require("dotenv/config");
const { ethers } = require("ethers");
const {
  compileContracts,
  getWallet,
  loadArtifact,
  readDeployments,
  sendContractCall
} = require("./lib");

function makeServiceId(name) {
  return ethers.id(name);
}

async function main() {
  compileContracts();
  const wallet = getWallet();
  const deployments = readDeployments();
  const artifact = loadArtifact("ServiceMarketplace");

  const services = [
    {
      serviceId: makeServiceId("Competitor Price Feed"),
      name: "Competitor Price Feed",
      description: "Competitive pricing API with pay-per-call responses.",
      endpointURL: process.env.PRICING_API_URL || "http://localhost:3101",
      model: 0,
      unitPrice: 2_000
    },
    {
      serviceId: makeServiceId("AI Report Generator"),
      name: "AI Report Generator",
      description: "Flat-fee markdown report generation for market monitoring.",
      endpointURL: process.env.REPORT_GENERATOR_URL || "http://localhost:3102",
      model: 2,
      unitPrice: 500_000
    },
    {
      serviceId: makeServiceId("Decentralized Storage"),
      name: "Decentralized Storage",
      description: "Low-cost blob storage billed by size.",
      endpointURL: process.env.STORAGE_API_URL || "http://localhost:3103",
      model: 3,
      unitPrice: 1_000
    }
  ];

  for (const service of services) {
    await sendContractCall(
      wallet,
      deployments.serviceMarketplace,
      artifact.abi,
      "listService",
      [
        service.serviceId,
        service.name,
        service.description,
        service.endpointURL,
        service.model,
        service.unitPrice
      ]
    );
  }

  console.log("Seeded marketplace services.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

