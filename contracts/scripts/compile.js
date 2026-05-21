const { compileContracts } = require("./lib");

function main() {
  compileContracts();
  console.log("Compiled contracts with local solc-js.");
}

main();

