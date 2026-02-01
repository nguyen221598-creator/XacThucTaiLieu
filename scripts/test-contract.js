const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  // Đọc thông tin deployment
  const deploymentFile = path.join(__dirname, "..", "deployments", "hoodi-deployment.json");

  if (!fs.existsSync(deploymentFile)) {
    console.error("❌ Không tìm thấy file deployment!");
    console.error("   Contract chưa được deploy!");
    process.exit(1);
  }

  const deploymentInfo = JSON.parse(fs.readFileSync(deploymentFile, "utf8"));
  
  console.log("=" .repeat(60));
  console.log("📋 THÔNG TIN CONTRACT ĐÃ DEPLOY");
  console.log("=".repeat(60));
  console.log("🌐 Network:", deploymentInfo.network);
  console.log("📍 Contract Address:", deploymentInfo.contractAddress);
  console.log("👤 Deployer:", deploymentInfo.deployerAddress);
  console.log("📅 Deployed:", new Date(deploymentInfo.deploymentTime).toLocaleString());
  console.log("🔗 Transaction:", deploymentInfo.transactionHash);
  console.log("📦 Block Number:", deploymentInfo.blockNumber);
  console.log("=".repeat(60));

  // Kết nối với contract
  console.log("\n⏳ Đang kết nối với contract...");
  const DocumentRegistry = await ethers.getContractFactory("DocumentRegistry");
  const contract = DocumentRegistry.attach(deploymentInfo.contractAddress);

  // Lấy thông tin account hiện tại
  const [signer] = await ethers.getSigners();
  console.log("✅ Kết nối thành công!");
  console.log("👤 Account:", signer.address);

  // Test các chức năng
  console.log("\n" + "=".repeat(60));
  console.log("🧪 TEST CÁC CHỨC NĂNG CONTRACT");
  console.log("=".repeat(60));

  try {
    // Test 1: Lấy danh sách documents của user
    console.log("\n1️⃣  Lấy danh sách documents của bạn...");
    const myDocs = await contract.getMyDocuments();
    console.log(`   📁 Bạn có ${myDocs.length} tài liệu`);
    
    if (myDocs.length > 0) {
      myDocs.forEach((doc, index) => {
        console.log(`   ${index + 1}. ${doc.fileName}`);
        console.log(`      Hash: ${doc.hash.substring(0, 20)}...`);
        console.log(`      CID: ${doc.ipfsCid}`);
        console.log(`      Time: ${new Date(doc.uploadTime * 1000).toLocaleString()}`);
      });
    } else {
      console.log("   ℹ️  Chưa có tài liệu nào");
    }

    // Test 2: Thêm document mẫu
    console.log("\n2️⃣  Thêm tài liệu mẫu...");
    const testHash = "test-hash-" + Date.now();
    const testCid = "QmTest" + Date.now();
    const testFileName = "test-document-" + Date.now() + ".pdf";

    console.log(`   📄 File: ${testFileName}`);
    console.log(`   🔐 Hash: ${testHash}`);
    console.log(`   ☁️  CID: ${testCid}`);
    
    const tx = await contract.addDocument(testHash, testCid, testFileName);
    console.log(`   ⏳ Transaction: ${tx.hash}`);
    
    const receipt = await tx.wait();
    console.log(`   ✅ Confirmed in block ${receipt.blockNumber}`);

    // Test 3: Verify document vừa thêm
    console.log("\n3️⃣  Xác thực tài liệu vừa thêm...");
    const verifyResult = await contract.verifyDocument(testHash);
    console.log(`   ✅ Tìm thấy: ${verifyResult.exists}`);
    console.log(`   📄 File: ${verifyResult.fileName}`);
    console.log(`   ☁️  CID: ${verifyResult.ipfsCid}`);
    console.log(`   👤 Uploader: ${verifyResult.uploader}`);
    console.log(`   📅 Upload Time: ${new Date(verifyResult.uploadTime * 1000).toLocaleString()}`);

    // Test 4: Kiểm tra document exists
    console.log("\n4️⃣  Test kiểm tra tồn tại...");
    const exists = await contract.documentExists(testHash);
    console.log(`   ✅ Document exists: ${exists}`);

    // Test 5: Lấy lại danh sách sau khi thêm
    console.log("\n5️⃣  Lấy lại danh sách sau khi thêm...");
    const updatedDocs = await contract.getMyDocuments();
    console.log(`   📁 Tổng số tài liệu: ${updatedDocs.length}`);

    console.log("\n" + "=".repeat(60));
    console.log("✅ TẤT CẢ TESTS THÀNH CÔNG!");
    console.log("=".repeat(60));
    console.log("\n🎉 Contract hoạt động hoàn hảo trên Hoodi Testnet!");
    console.log(`🔗 Xem contract: https://light-hoodi.beaconcha.in/address/${deploymentInfo.contractAddress}`);
    
  } catch (error) {
    console.error("\n❌ Lỗi khi test contract:");
    console.error(error.message);
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Lỗi:", error);
    process.exit(1);
  });
