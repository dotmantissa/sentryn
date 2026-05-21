const { compileContracts, loadArtifact } = require("../scripts/lib");

function main() {
  compileContracts();
  const names = [
    "AgentRegistry",
    "ServiceMarketplace",
    "NanopaymentChannel",
    "AgentEscrow",
    "CreditLedger"
  ];

  for (const name of names) {
    const artifact = loadArtifact(name);
    if (!artifact.abi || !artifact.bytecode || artifact.bytecode === "0x") {
      throw new Error(`Invalid artifact for ${name}`);
    }
  }

  console.log("Contract artifacts verified.");
}

main();
