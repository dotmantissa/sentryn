import crypto from "node:crypto";
import axios from "axios";
import { env } from "../config.js";
import {
  approveUsdc,
  formatUsdc,
  getDeployerAddress,
  getUsdcBalance,
  signTypedData as signTypedDataLocal,
  writeContract
} from "../chain/arc.js";

const circleClient = axios.create({
  baseURL: "https://api.circle.com/v1/w3s/developer",
  headers: {
    Authorization: env.CIRCLE_API_KEY ? `Bearer ${env.CIRCLE_API_KEY}` : undefined,
    "Content-Type": "application/json"
  }
});

function uniqueEntitySecret() {
  const ciphertext = env.CIRCLE_ENTITY_SECRET_CIPHERTEXT || env.CIRCLE_ENTITY_SECRET;
  if (!ciphertext) {
    throw new Error("CIRCLE_ENTITY_SECRET_CIPHERTEXT is required for live Circle Wallets mode.");
  }
  return `${ciphertext}.${crypto.randomUUID()}`;
}

export async function provisionAgentWallet(agentId: string): Promise<{ walletId: string; walletAddress: string }> {
  if (!env.CIRCLE_API_KEY) {
    const deployerAddress = await getDeployerAddress();
    return {
      walletId: `demo-wallet-${agentId}`,
      walletAddress: deployerAddress
    };
  }

  let walletSetId = env.CIRCLE_WALLET_SET_ID;
  if (!walletSetId) {
    const walletSetResponse = await circleClient.post("/walletSets", {
      idempotencyKey: crypto.randomUUID(),
      entitySecretCiphertext: uniqueEntitySecret(),
      name: "Sentryn Agent Wallet Set"
    });
    walletSetId = walletSetResponse.data?.data?.walletSet?.id || walletSetResponse.data?.data?.id;
  }

  const response = await circleClient.post("/wallets", {
    idempotencyKey: crypto.randomUUID(),
    entitySecretCiphertext: uniqueEntitySecret(),
    walletSetId,
    blockchains: ["ARC-TESTNET"],
    count: 1,
    accountType: "EOA",
    metadata: [{ name: `Agent ${agentId}`, refId: agentId }]
  });

  const wallet = response.data?.data?.wallets?.[0];
  if (!wallet) {
    throw new Error("Circle Wallet provisioning did not return a wallet.");
  }

  return {
    walletId: wallet.id,
    walletAddress: wallet.address
  };
}

export async function getUSDCBalance(walletId: string): Promise<string> {
  if (!env.CIRCLE_API_KEY) {
    const address = await getDeployerAddress();
    const balance = await getUsdcBalance(address);
    return formatUsdc(balance);
  }

  const response = await circleClient.get(`/wallets/${walletId}/balances`);
  const balance = response.data?.data?.tokenBalances?.find((entry: { token?: { symbol?: string } }) => entry.token?.symbol === "USDC");
  return balance?.amount || "0.000000";
}

export async function transferUSDC(
  fromWalletId: string,
  toAddress: string,
  amountUSDC: string
): Promise<{ transactionId: string; txHash: string }> {
  if (!env.CIRCLE_API_KEY) {
    const tx = await writeContract("IERC20", env.USDC_CONTRACT_ADDRESS, "transfer", [toAddress, BigInt(Math.round(Number(amountUSDC) * 1_000_000))]);
    return {
      transactionId: `demo-transfer-${fromWalletId}-${Date.now()}`,
      txHash: tx.txHash
    };
  }

  const response = await circleClient.post("/transactions/transfer", {
    idempotencyKey: crypto.randomUUID(),
    entitySecretCiphertext: uniqueEntitySecret(),
    walletId: fromWalletId,
    destinationAddress: toAddress,
    amounts: [amountUSDC],
    tokenId: env.USDC_CONTRACT_ADDRESS,
    blockchain: "ARC-TESTNET",
    feeLevel: "MEDIUM"
  });

  return {
    transactionId: response.data?.data?.id || `transfer-${fromWalletId}-${Date.now()}`,
    txHash: response.data?.data?.txHash || response.data?.data?.transactionHash || ""
  };
}

export async function approveContract(
  walletId: string,
  contractAddress: string,
  amountUSDC: string
): Promise<{ txHash: string }> {
  if (!env.CIRCLE_API_KEY) {
    const tx = await approveUsdc(contractAddress, BigInt(Math.round(Number(amountUSDC) * 1_000_000)));
    return { txHash: tx.txHash };
  }

  const response = await circleClient.post("/transactions/contractExecution", {
    idempotencyKey: crypto.randomUUID(),
    entitySecretCiphertext: uniqueEntitySecret(),
    walletId,
    contractAddress: env.USDC_CONTRACT_ADDRESS,
    abiFunctionSignature: "approve(address,uint256)",
    abiParameters: [contractAddress, String(BigInt(Math.round(Number(amountUSDC) * 1_000_000)))],
    blockchain: "ARC-TESTNET",
    feeLevel: "MEDIUM"
  });

  return {
    txHash: response.data?.data?.txHash || response.data?.data?.transactionHash || ""
  };
}

export async function signTypedPaymentData(
  walletId: string,
  typedData: {
    domain: Record<string, unknown>;
    types: Record<string, Array<{ name: string; type: string }>>;
    primaryType: string;
    message: Record<string, unknown>;
  }
) {
  if (!env.CIRCLE_API_KEY) {
    return signTypedDataLocal({
      domain: typedData.domain,
      types: typedData.types,
      message: typedData.message
    });
  }

  const response = await circleClient.post("/sign/typedData", {
    entitySecretCiphertext: uniqueEntitySecret(),
    walletId,
    data: JSON.stringify(typedData),
    blockchain: "ARC-TESTNET",
    memo: "Sentryn nanopayment authorization"
  });

  return response.data?.data?.signature as string;
}
