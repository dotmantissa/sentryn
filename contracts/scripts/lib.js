const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const solc = require("solc");
const { ethers } = require("ethers");

const ROOT = path.join(__dirname, "..");
const CONTRACTS_DIR = path.join(ROOT, "contracts");
const ARTIFACTS_DIR = path.join(ROOT, "artifacts");
const DEPLOYMENTS_PATH = path.join(ROOT, "deployments.json");
const RPC_URL = process.env.ARC_RPC_URL || "https://rpc.testnet.arc.network";
const CHAIN_ID = Number(process.env.ARC_CHAIN_ID || 5042002);
const USDC = process.env.USDC_CONTRACT_ADDRESS || "0x3600000000000000000000000000000000000000";

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function rpc(method, params) {
  const payload = JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method,
    params
  });

  const output = execFileSync(
    "curl",
    [
      "-4",
      "-sS",
      "-m",
      "20",
      "-X",
      "POST",
      RPC_URL,
      "-H",
      "content-type: application/json",
      "--data",
      payload
    ],
    { encoding: "utf8" }
  );

  const response = JSON.parse(output);
  if (response.error) {
    throw new Error(`${method} failed: ${response.error.message}`);
  }
  return response.result;
}

function resolveImport(importPath) {
  const candidates = [
    path.join(CONTRACTS_DIR, importPath),
    path.join(ROOT, "..", "node_modules", importPath),
    path.join(ROOT, "..", "node_modules", "@openzeppelin", "contracts", importPath.replace(/^@openzeppelin\/contracts\//, "")),
    path.join(ROOT, importPath)
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return { contents: fs.readFileSync(candidate, "utf8") };
    }
  }

  return { error: `Import not found: ${importPath}` };
}

function compileContracts() {
  const sources = {};
  for (const file of fs.readdirSync(CONTRACTS_DIR)) {
    if (file.endsWith(".sol")) {
      const fullPath = path.join(CONTRACTS_DIR, file);
      sources[file] = {
        content: fs.readFileSync(fullPath, "utf8")
      };
    }
  }

  const input = {
    language: "Solidity",
    sources,
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      },
      outputSelection: {
        "*": {
          "*": ["abi", "evm.bytecode.object"]
        }
      }
    }
  };

  const output = JSON.parse(solc.compile(JSON.stringify(input), { import: resolveImport }));
  if (output.errors) {
    const errors = output.errors.filter((entry) => entry.severity === "error");
    if (errors.length > 0) {
      throw new Error(errors.map((entry) => entry.formattedMessage).join("\n"));
    }
  }

  ensureDir(ARTIFACTS_DIR);

  for (const [sourceName, contracts] of Object.entries(output.contracts)) {
    for (const [contractName, artifact] of Object.entries(contracts)) {
      fs.writeFileSync(
        path.join(ARTIFACTS_DIR, `${contractName}.json`),
        JSON.stringify(
          {
            contractName,
            sourceName,
            abi: artifact.abi,
            bytecode: `0x${artifact.evm.bytecode.object}`
          },
          null,
          2
        )
      );
    }
  }

  return output.contracts;
}

function loadArtifact(name) {
  return JSON.parse(fs.readFileSync(path.join(ARTIFACTS_DIR, `${name}.json`), "utf8"));
}

function getWallet() {
  const privateKey = process.env.DEPLOYER_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("DEPLOYER_PRIVATE_KEY is not set");
  }
  return new ethers.Wallet(privateKey);
}

async function signAndSend(wallet, txRequest) {
  const nonceHex = rpc("eth_getTransactionCount", [wallet.address, "pending"]);
  const gasPriceHex = rpc("eth_gasPrice", []);
  const gasLimitHex = rpc("eth_estimateGas", [
    {
      from: wallet.address,
      to: txRequest.to || undefined,
      data: txRequest.data,
      value: txRequest.value ? ethers.toBeHex(txRequest.value) : undefined
    }
  ]);

  const tx = {
    chainId: CHAIN_ID,
    type: 2,
    nonce: Number(nonceHex),
    to: txRequest.to,
    data: txRequest.data,
    value: txRequest.value || 0n,
    gasLimit: (BigInt(gasLimitHex) * 12n) / 10n,
    maxPriorityFeePerGas: BigInt(gasPriceHex),
    maxFeePerGas: BigInt(gasPriceHex) * 2n
  };

  const signed = await wallet.signTransaction(tx);
  const txHash = rpc("eth_sendRawTransaction", [signed]);
  return waitForReceipt(txHash);
}

function waitForReceipt(txHash) {
  const started = Date.now();
  while (Date.now() - started < 240_000) {
    const receipt = rpc("eth_getTransactionReceipt", [txHash]);
    if (receipt) {
      if (receipt.status !== "0x1") {
        throw new Error(`Transaction failed: ${txHash}`);
      }
      return receipt;
    }
    execFileSync("sleep", ["2"]);
  }
  throw new Error(`Timed out waiting for receipt: ${txHash}`);
}

async function deployContract(wallet, artifactName, args = []) {
  const artifact = loadArtifact(artifactName);
  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, wallet);
  const deployTx = await factory.getDeployTransaction(...args);
  const receipt = await signAndSend(wallet, {
    data: deployTx.data
  });
  const address = receipt.contractAddress;
  if (!address) {
    throw new Error(`No contract address for ${artifactName}`);
  }
  return {
    address,
    abi: artifact.abi,
    receipt
  };
}

async function sendContractCall(wallet, contractAddress, abi, functionName, args = []) {
  const iface = new ethers.Interface(abi);
  const data = iface.encodeFunctionData(functionName, args);
  return signAndSend(wallet, {
    to: contractAddress,
    data
  });
}

function writeDeployments(deployments) {
  fs.writeFileSync(DEPLOYMENTS_PATH, JSON.stringify(deployments, null, 2));
}

function readDeployments() {
  return JSON.parse(fs.readFileSync(DEPLOYMENTS_PATH, "utf8"));
}

module.exports = {
  ARTIFACTS_DIR,
  CHAIN_ID,
  DEPLOYMENTS_PATH,
  RPC_URL,
  USDC,
  compileContracts,
  deployContract,
  getWallet,
  loadArtifact,
  readDeployments,
  rpc,
  sendContractCall,
  waitForReceipt,
  writeDeployments
};

