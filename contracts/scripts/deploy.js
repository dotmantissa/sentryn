require("dotenv/config");
const {
  CHAIN_ID,
  RPC_URL,
  USDC,
  compileContracts,
  deployContract,
  getWallet,
  loadArtifact,
  sendContractCall,
  writeDeployments
} = require("./lib");

async function main() {
  compileContracts();

  const wallet = getWallet();
  const owner = wallet.address;

  const creditLedger = await deployContract(wallet, "CreditLedger", [owner]);
  const agentRegistry = await deployContract(wallet, "AgentRegistry", [owner]);
  const serviceMarketplace = await deployContract(wallet, "ServiceMarketplace", [owner]);
  const nanopaymentChannel = await deployContract(wallet, "NanopaymentChannel", [
    agentRegistry.address,
    serviceMarketplace.address,
    creditLedger.address,
    USDC
  ]);
  const agentEscrow = await deployContract(wallet, "AgentEscrow", [
    agentRegistry.address,
    serviceMarketplace.address,
    creditLedger.address,
    USDC
  ]);

  const creditLedgerArtifact = loadArtifact("CreditLedger");
  const agentRegistryArtifact = loadArtifact("AgentRegistry");
  const serviceMarketplaceArtifact = loadArtifact("ServiceMarketplace");

  await sendContractCall(wallet, creditLedger.address, creditLedgerArtifact.abi, "grantAuthorization", [nanopaymentChannel.address]);
  await sendContractCall(wallet, creditLedger.address, creditLedgerArtifact.abi, "grantAuthorization", [agentEscrow.address]);
  await sendContractCall(wallet, agentRegistry.address, agentRegistryArtifact.abi, "grantAuthorization", [nanopaymentChannel.address]);
  await sendContractCall(wallet, agentRegistry.address, agentRegistryArtifact.abi, "grantAuthorization", [agentEscrow.address]);
  await sendContractCall(wallet, serviceMarketplace.address, serviceMarketplaceArtifact.abi, "grantAuthorization", [nanopaymentChannel.address]);
  await sendContractCall(wallet, serviceMarketplace.address, serviceMarketplaceArtifact.abi, "grantAuthorization", [agentEscrow.address]);

  const deployments = {
    network: "arcTestnet",
    rpcUrl: RPC_URL,
    chainId: CHAIN_ID,
    usdc: USDC,
    deployer: owner,
    creditLedger: creditLedger.address,
    agentRegistry: agentRegistry.address,
    serviceMarketplace: serviceMarketplace.address,
    nanopaymentChannel: nanopaymentChannel.address,
    agentEscrow: agentEscrow.address
  };

  writeDeployments(deployments);
  console.log(JSON.stringify(deployments, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

