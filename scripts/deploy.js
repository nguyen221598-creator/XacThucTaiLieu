const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Bắt đầu deploy Smart Contract DocumentRegistry...\n");

  // Lấy thông tin người deploy
  const [deployer] = await ethers.getSigners();
  console.log("📍 Deploying contracts with account:", deployer.address);

  // Kiểm tra balance
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", ethers.utils.formatEther(balance), "ETH\n");

  // Kiểm tra có đủ ETH không (ít nhất 0.01 ETH)
  if (balance.lt(ethers.utils.parseEther("0.01"))) {
    console.warn("⚠️  CẢNH BÁO: Balance thấp! Nên có ít nhất 0.01 ETH để deploy.");
    console.warn("    Lấy ETH test tại: https://holesky-faucet.pk910.de/\n");
  }

  // Deploy contract
  console.log("⏳ Đang deploy contract...");
  const DocumentRegistry = await ethers.getContractFactory("DocumentRegistry");
  const documentRegistry = await DocumentRegistry.deploy();

  await documentRegistry.deployed();

  console.log("✅ Contract đã được deploy thành công!\n");
  console.log("📋 Thông tin Contract:");
  console.log("   ├─ Contract Address:", documentRegistry.address);
  console.log("   ├─ Deployer Address:", deployer.address);
  console.log("   ├─ Network:", hre.network.name);
  console.log("   └─ Block Number:", await ethers.provider.getBlockNumber());

  // Lấy transaction hash của deployment
  console.log("\n🔗 Transaction Details:");
  console.log("   └─ Transaction Hash:", documentRegistry.deployTransaction.hash);

  // Đợi vài block confirmations
  console.log("\n⏳ Đợi confirmations...");
  await documentRegistry.deployTransaction.wait(3);
  console.log("✅ Đã có 3 block confirmations!");

  // Tạo file lưu thông tin deployment
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: documentRegistry.address,
    deployerAddress: deployer.address,
    deploymentTime: new Date().toISOString(),
    transactionHash: documentRegistry.deployTransaction.hash,
    blockNumber: await ethers.provider.getBlockNumber(),
  };

  // Lưu vào file JSON
  const deploymentsDir = path.join(__dirname, "..", "deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir);
  }

  const deploymentFile = path.join(
    deploymentsDir,
    `${hre.network.name}-deployment.json`
  );
  fs.writeFileSync(deploymentFile, JSON.stringify(deploymentInfo, null, 2));
  console.log("\n💾 Thông tin deployment đã được lưu vào:", deploymentFile);

  // Lưu ABI cho Frontend sử dụng
  const artifactPath = path.join(
    __dirname,
    "..",
    "artifacts",
    "contracts",
    "DocumentRegistry.sol",
    "DocumentRegistry.json"
  );
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  
  const abiDir = path.join(__dirname, "..", "abi");
  if (!fs.existsSync(abiDir)) {
    fs.mkdirSync(abiDir);
  }

  const abiFile = path.join(abiDir, "DocumentRegistry.json");
  const abiData = {
    contractName: "DocumentRegistry",
    abi: artifact.abi,
    networks: {
      [hre.network.name]: {
        address: documentRegistry.address,
        transactionHash: documentRegistry.deployTransaction.hash,
      },
    },
  };
  fs.writeFileSync(abiFile, JSON.stringify(abiData, null, 2));
  console.log("📄 ABI đã được lưu vào:", abiFile);

  // Hiển thị link explorer
  if (hre.network.name === "holesky") {
    console.log("\n🔍 Xem contract trên Etherscan:");
    console.log(
      `   https://holesky.etherscan.io/address/${documentRegistry.address}`
    );
    console.log("\n🔍 Xem transaction:");
    console.log(
      `   https://holesky.etherscan.io/tx/${documentRegistry.deployTransaction.hash}`
    );
  }

  console.log("\n" + "=".repeat(60));
  console.log("🎉 DEPLOY HOÀN TẤT!");
  console.log("=".repeat(60));
  console.log("\n📝 Lưu lại địa chỉ contract này để sử dụng ở Frontend:");
  console.log(`   ${documentRegistry.address}\n`);

  // Verify contract trên Etherscan (nếu có API key)
  if (process.env.ETHERSCAN_API_KEY && hre.network.name === "holesky") {
    console.log("\n⏳ Đợi một chút trước khi verify contract...");
    await new Promise((resolve) => setTimeout(resolve, 30000)); // Đợi 30s

    console.log("🔍 Đang verify contract trên Etherscan...");
    try {
      await hre.run("verify:verify", {
        address: documentRegistry.address,
        constructorArguments: [],
      });
      console.log("✅ Contract đã được verify thành công!");
    } catch (error) {
      console.log("⚠️  Verify thất bại (có thể contract đã được verify):");
      console.log("   ", error.message);
    }
  }
}

// Execute deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ LỖI KHI DEPLOY:");
    console.error(error);
    process.exit(1);
  });
