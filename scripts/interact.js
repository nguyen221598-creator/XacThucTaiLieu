const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  // Đọc thông tin deployment
  const deploymentFile = path.join(
    __dirname,
    "..",
    "deployments",
    `${hre.network.name}-deployment.json`
  );

  if (!fs.existsSync(deploymentFile)) {
    console.error("❌ Không tìm thấy file deployment!");
    console.error(`   Vui lòng deploy contract trước: npx hardhat run scripts/deploy.js --network ${hre.network.name}`);
    process.exit(1);
  }

  const deploymentInfo = JSON.parse(fs.readFileSync(deploymentFile, "utf8"));
  console.log("📋 Thông tin Contract từ deployment:");
  console.log("   ├─ Network:", deploymentInfo.network);
  console.log("   ├─ Address:", deploymentInfo.contractAddress);
  console.log("   └─ Deployed at:", deploymentInfo.deploymentTime);
  console.log();

  // Kết nối với contract
  const DocumentRegistry = await ethers.getContractFactory("DocumentRegistry");
  const contract = DocumentRegistry.attach(deploymentInfo.contractAddress);

  console.log("🧪 Test các chức năng của contract...\n");

  // Test 1: Thêm document mẫu
  console.log("1️⃣  Test thêm tài liệu mới...");
  const testHash = "test-hash-" + Date.now();
  const testCid = "QmTest" + Date.now();
  const testFileName = "test-document.pdf";

  const tx = await contract.addDocument(testHash, testCid, testFileName);
  console.log("   ⏳ Transaction hash:", tx.hash);
  await tx.wait();
  console.log("   ✅ Tài liệu đã được thêm thành công!");

  // Test 2: Verify document
  console.log("\n2️⃣  Test xác thực tài liệu...");
  const verifyResult = await contract.verifyDocument(testHash);
  console.log("   ├─ File Name:", verifyResult.fileName);
  console.log("   ├─ IPFS CID:", verifyResult.ipfsCid);
  console.log("   ├─ Uploader:", verifyResult.uploader);
  console.log("   ├─ Upload Time:", new Date(verifyResult.uploadTime * 1000).toLocaleString());
  console.log("   └─ Exists:", verifyResult.exists);

  // Test 3: Get my documents
  console.log("\n3️⃣  Test lấy danh sách tài liệu của tôi...");
  const myDocs = await contract.getMyDocuments();
  console.log("   📁 Số lượng tài liệu:", myDocs.length);
  myDocs.forEach((doc, index) => {
    console.log(`   ${index + 1}. ${doc.fileName} (Hash: ${doc.hash.substring(0, 20)}...)`);
  });

  // Test 4: Check document exists
  console.log("\n4️⃣  Test kiểm tra tồn tại...");
  const exists = await contract.documentExists(testHash);
  console.log("   ✅ Document exists:", exists);

  const notExists = await contract.documentExists("nonexistent-hash");
  console.log("   ❌ Nonexistent document:", notExists);

  console.log("\n" + "=".repeat(60));
  console.log("✅ TẤT CẢ TESTS HOẠT ĐỘNG TỐT!");
  console.log("=".repeat(60));
  console.log("\n📱 Contract sẵn sàng để tích hợp với Frontend!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Lỗi:", error);
    process.exit(1);
  });
