const { ethers, upgrades } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const MyContract = await ethers.getContractFactory("MyContract");

  // deployProxy(ContractFactory, [args for initialize], { kind: 'uups' })
  const myContract = await upgrades.deployProxy(MyContract, [42], {
    initializer: "initialize",
    kind: "uups",
  });

  await myContract.waitForDeployment(); // Hardhat v2/ethers v6 syntax

  console.log("Proxy deployed to:", await myContract.getAddress());
  
  // To find the implementation address (optional but helpful)
  const implementationAddress = await upgrades.erc1967.getImplementationAddress(
    await myContract.getAddress()
  );
  console.log("Implementation deployed to:", implementationAddress);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });