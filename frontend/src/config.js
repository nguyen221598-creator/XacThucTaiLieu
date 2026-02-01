// Contract configuration
export const CONTRACT_ADDRESS = "0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21";

// Network configuration - Celo Sepolia Testnet
export const NETWORK_CONFIG = {
  chainId: "0xaa044c", // 11142220 in hex
  chainName: "Celo Sepolia Testnet",
  nativeCurrency: {
    name: "CELO",
    symbol: "CELO",
    decimals: 18
  },
  rpcUrls: ["https://rpc.ankr.com/celo_sepolia"],
  blockExplorerUrls: ["https://celo-alfajores.celoscan.io"]
};

// Backend API URL
export const BACKEND_URL = "http://localhost:5000";
