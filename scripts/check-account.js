const hre = require("hardhat");

async function main() {
  console.log("🔍 Kiểm tra thông tin tài khoản và mạng\n");
  console.log("=".repeat(60));

  // Network info
  console.log("📡 Network Information:");
  console.log("   ├─ Network Name:", hre.network.name);
  console.log("   ├─ Chain ID:", (await ethers.provider.getNetwork()).chainId);

  // Account info
  const [deployer] = await ethers.getSigners();
  console.log("\n👤 Account Information:");
  console.log("   ├─ Address:", deployer.address);

  // Balance
  const balance = await ethers.provider.getBalance(deployer.address);
  const balanceInEth = ethers.utils.formatEther(balance);
  console.log("   └─ Balance:", balanceInEth, "ETH");

  // Check if ready to deploy
  console.log("\n✅ Deployment Readiness Check:");
  
  if (hre.network.name === "localhost" || hre.network.name === "hardhat") {
    console.log("   ├─ Network: ✅ Local network (ready for testing)");
    console.log("   └─ Balance: ✅ Unlimited (local network)");
  } else if (hre.network.name === "holesky") {
    const minBalance = 0.01;
    if (parseFloat(balanceInEth) >= minBalance) {
      console.log("   ├─ Network: ✅ Holesky Testnet");
      console.log(`   └─ Balance: ✅ ${balanceInEth} ETH (đủ để deploy)`);
      console.log("\n🚀 SẴN SÀNG ĐỂ DEPLOY!");
    } else {
      console.log("   ├─ Network: ✅ Holesky Testnet");
      console.log(`   └─ Balance: ⚠️  ${balanceInEth} ETH (cần ít nhất ${minBalance} ETH)`);
      console.log("\n⚠️  CẦN THÊM ETH TỪ FAUCET!");
      console.log("\n📝 Faucets:");
      console.log("   • https://holesky-faucet.pk910.de/");
      console.log("   • https://faucet.quicknode.com/ethereum/holesky");
    }
  } else {
    console.log("   └─ Network: ⚠️  Unknown network");
  }

  console.log("\n" + "=".repeat(60));

  // Block number
  const blockNumber = await ethers.provider.getBlockNumber();
  console.log("\n📊 Current Block Number:", blockNumber);

  // Gas price
  const gasPrice = await ethers.provider.getGasPrice();
  console.log("⛽ Current Gas Price:", ethers.utils.formatUnits(gasPrice, "gwei"), "Gwei");

  console.log();
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ Lỗi:", error.message);
    process.exit(1);
  });
