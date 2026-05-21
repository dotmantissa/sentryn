import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { ethers } from "ethers";
import { env } from "../config.js";

const execFileAsync = promisify(execFile);
const fallbackRpcUrls = [
  env.ARC_RPC_URL,
  "https://rpc.quicknode.testnet.arc.network"
].filter((value, index, all) => Boolean(value) && all.indexOf(value) === index);

const agentRegistryAbi = [
  "function registerAgent(bytes32 agentId,address walletAddress,uint256 budgetCeiling,string metadataURI)",
  "function recordSpend(bytes32 agentId,uint256 amount)",
  "function agents(bytes32 agentId) view returns (address owner,address walletAddress,uint256 budgetCeiling,uint256 totalSpent,bool active,string metadataURI)"
];

const serviceMarketplaceAbi = [
  "function getAllListings() view returns (bytes32[])",
  "function getListingDetails(bytes32 serviceId) view returns ((address provider,string name,string description,string endpointURL,uint8 model,uint256 unitPrice,bool active,uint256 totalRevenue))"
];

const nanopaymentChannelAbi = [
  "function openChannel(bytes32 channelId,bytes32 agentId,bytes32 serviceId,address providerWallet,uint256 deposit,uint256 duration)",
  "function settleChannel(bytes32 channelId,uint256 totalOwed,bytes agentSignature)",
  "function reclaimExpiredChannel(bytes32 channelId)",
  "function channels(bytes32 channelId) view returns (bytes32 agentId,address agentWallet,bytes32 serviceId,address providerWallet,uint256 deposited,uint256 settled,uint256 expiry,bool closed)"
];

const agentEscrowAbi = [
  "function createDeal(bytes32 dealId,bytes32 agentId,bytes32 serviceId,address providerWallet,uint256 amount)",
  "function submitDeliverable(bytes32 dealId,bytes32 deliverableHash)",
  "function releaseFunds(bytes32 dealId)",
  "function disputeDeal(bytes32 dealId)",
  "function autoRelease(bytes32 dealId)",
  "function deals(bytes32 dealId) view returns (bytes32 agentId,address agentWallet,bytes32 serviceId,address providerWallet,uint256 amount,bytes32 deliverableHash,uint8 status,uint256 createdAt,uint256 releaseAfter)"
];

const creditLedgerAbi = [
  "function record(bytes32 agentId,bytes32 serviceId,uint256 amount,uint8 txType,bytes32 txHash)",
  "function getHistory(bytes32 agentId) view returns ((bytes32 agentId,bytes32 serviceId,uint256 amount,uint8 txType,bytes32 txHash,uint256 timestamp)[])",
  "function getTotalSpend(bytes32 agentId) view returns (uint256)",
  "function getSpendByService(bytes32 agentId,bytes32 serviceId) view returns (uint256)"
];

const erc20Abi = [
  "function balanceOf(address owner) view returns (uint256)",
  "function approve(address spender,uint256 amount) returns (bool)"
];

const abiMap = {
  AgentRegistry: agentRegistryAbi,
  ServiceMarketplace: serviceMarketplaceAbi,
  NanopaymentChannel: nanopaymentChannelAbi,
  AgentEscrow: agentEscrowAbi,
  CreditLedger: creditLedgerAbi,
  IERC20: erc20Abi
} as const;

function getWallet() {
  if (!process.env.DEPLOYER_PRIVATE_KEY) {
    throw new Error("DEPLOYER_PRIVATE_KEY is required for demo-mode Arc execution.");
  }
  return new ethers.Wallet(process.env.DEPLOYER_PRIVATE_KEY);
}

export type ContractName = keyof typeof abiMap;

async function curlRpc(method: string, params: unknown[]) {
  const payload = JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method,
    params
  });

  let lastError: unknown;
  for (const rpcUrl of fallbackRpcUrls) {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const { stdout } = await execFileAsync("curl", [
          "-4",
          "-sS",
          "-m",
          "20",
          "-X",
          "POST",
          rpcUrl,
          "-H",
          "content-type: application/json",
          "--data",
          payload
        ]);
        const response = JSON.parse(stdout) as { result?: string; error?: { message: string } };
        if (response.error) {
          throw new Error(`${method} failed: ${response.error.message}`);
        }
        return response.result as string;
      } catch (error) {
        lastError = error;
        await new Promise((resolve) => setTimeout(resolve, 750 * (attempt + 1)));
      }
    }
  }
  throw lastError instanceof Error ? lastError : new Error(`${method} failed`);
}

export async function getNativeBalance(address: string) {
  return curlRpc("eth_getBalance", [address, "latest"]);
}

export async function getContractCode(address: string) {
  return curlRpc("eth_getCode", [address, "latest"]);
}

export async function readContract<T = unknown>(
  contractName: ContractName,
  address: string,
  functionName: string,
  args: unknown[] = []
) {
  const iface = new ethers.Interface(abiMap[contractName]);
  const data = iface.encodeFunctionData(functionName, args);
  const result = await curlRpc("eth_call", [{ to: address, data }, "latest"]);
  const decoded = iface.decodeFunctionResult(functionName, result);
  return decoded as T;
}

async function waitForReceipt(txHash: string) {
  const started = Date.now();
  while (Date.now() - started < 120_000) {
    const receipt = await curlRpc("eth_getTransactionReceipt", [txHash]);
    if (receipt !== "0x" && receipt !== null) {
      const parsed = JSON.parse(JSON.stringify(receipt)) as Record<string, string>;
      if (parsed.status !== "0x1") {
        throw new Error(`Transaction failed: ${txHash}`);
      }
      return parsed;
    }
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
  throw new Error(`Timed out waiting for receipt: ${txHash}`);
}

async function sendRawTx(tx: string) {
  const txHash = await curlRpc("eth_sendRawTransaction", [tx]);
  const receipt = await waitForReceipt(txHash);
  return { txHash, receipt };
}

async function prepareFees(from: string, to: string | undefined, data: string) {
  const [nonceHex, gasPriceHex, gasLimitHex] = await Promise.all([
    curlRpc("eth_getTransactionCount", [from, "pending"]),
    curlRpc("eth_gasPrice", []),
    curlRpc("eth_estimateGas", [{ from, to, data }])
  ]);

  return {
    nonce: Number(nonceHex),
    gasLimit: (BigInt(gasLimitHex) * 12n) / 10n,
    gasPrice: BigInt(gasPriceHex)
  };
}

export async function writeContract(
  contractName: ContractName,
  address: string,
  functionName: string,
  args: unknown[] = []
) {
  const wallet = getWallet();
  const iface = new ethers.Interface(abiMap[contractName]);
  const data = iface.encodeFunctionData(functionName, args);
  const { nonce, gasLimit, gasPrice } = await prepareFees(wallet.address, address, data);

  const signed = await wallet.signTransaction({
    chainId: env.ARC_CHAIN_ID,
    type: 2,
    nonce,
    to: address,
    data,
    gasLimit,
    maxPriorityFeePerGas: gasPrice,
    maxFeePerGas: gasPrice * 2n
  });

  return sendRawTx(signed);
}

export async function signTypedData(typedData: {
  domain: ethers.TypedDataDomain;
  types: Record<string, Array<{ name: string; type: string }>>;
  message: Record<string, unknown>;
}) {
  return getWallet().signTypedData(typedData.domain, typedData.types, typedData.message);
}

export async function getDeployerAddress() {
  return getWallet().address;
}

export async function getUsdcBalance(address: string) {
  const [balance] = await readContract<[bigint]>("IERC20", env.USDC_CONTRACT_ADDRESS, "balanceOf", [address]);
  return balance;
}

export async function approveUsdc(spender: string, amount: bigint) {
  return writeContract("IERC20", env.USDC_CONTRACT_ADDRESS, "approve", [spender, amount]);
}

export function parseUsdc(amount: string) {
  return ethers.parseUnits(amount, 6);
}

export function formatUsdc(amount: bigint) {
  return ethers.formatUnits(amount, 6);
}
