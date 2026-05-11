require("@nomicfoundation/hardhat-toolbox");
require("@openzeppelin/hardhat-upgrades");
require("dotenv").config();


/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.22",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
  sepolia: {
  // url: 'https://eth-sepolia.g.alchemy.com/v2/REPLACE_WITH_YOUR_API_KEY',
    url : 'https://eth-sepolia.g.alchemy.com/v2/5FSQaCxoYPC7KWDWtV6ma',
    accounts: [process.env.PRIVATE_KEY],
    },
  }
};