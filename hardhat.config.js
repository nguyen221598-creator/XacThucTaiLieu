require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    // Cấu hình cho Ethereum Hoodi Testnet
    hoodi: {
      url: process.env.HOODI_RPC_URL || "https://0xrpc.io/hoodi",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 560048,
      gasPrice: 20000000000 // 20 gwei
    },
    // Cấu hình cho Celo Sepolia Testnet
    celoSepolia: {
      url: process.env.CELO_SEPOLIA_RPC_URL || "https://rpc.ankr.com/celo_sepolia",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 11142220
    },
    // Mạng local để test (hardhat node)
    localhost: {
      url: "http://127.0.0.1:8545"
    }
  },
  // Cấu hình Etherscan để verify contract (optional)
  etherscan: {
    apiKey: {
      holesky: process.env.ETHERSCAN_API_KEY || ""
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
