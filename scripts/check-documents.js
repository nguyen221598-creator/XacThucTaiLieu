const hre = require("hardhat");

async function main() {
  console.log("\n🔍 Kiểm tra tài liệu trên Blockchain...\n");

  const contractAddress = "0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21";
  const userAddress = "0x60911aa9B53D1f80E2729cF6c2deC8F391Ee8F20";

  // Lấy contract instance
  const DocumentRegistry = await hre.ethers.getContractFactory("DocumentRegistry");
  const contract = DocumentRegistry.attach(contractAddress);

  console.log("📍 Contract Address:", contractAddress);
  console.log("👤 User Address:", userAddress);
  console.log("─".repeat(60));

  try {
    // 1. Kiểm tra số lượng documents của user
    console.log("\n1️⃣ Kiểm tra số lượng documents...");
    const count = await contract.getUserDocumentCount(userAddress);
    console.log("   📊 Total documents:", count.toString());

    // 2. Lấy danh sách documents
    console.log("\n2️⃣ Lấy danh sách documents...");
    const docs = await contract.getMyDocuments();
    console.log("   📋 Documents array length:", docs.length);

    if (docs.length > 0) {
      console.log("\n   ✅ Documents found:");
      docs.forEach((doc, index) => {
        console.log(`\n   Document #${index + 1}:`);
        console.log("   ├─ Hash:", doc.hash);
        console.log("   ├─ IPFS CID:", doc.ipfsCid);
        console.log("   ├─ File Name:", doc.fileName);
        console.log("   ├─ Uploader:", doc.uploader);
        console.log("   └─ Upload Time:", new Date(doc.uploadTime.toNumber() * 1000).toLocaleString());
      });
    } else {
      console.log("   ⚠️ Không tìm thấy documents nào!");
    }

    // 3. Test với hash cụ thể (từ transaction log)
    console.log("\n3️⃣ Test với hash cụ thể...");
    const testHash = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
    console.log("   🔍 Testing hash:", testHash);
    
    const exists = await contract.documentExists(testHash);
    console.log("   📌 Document exists:", exists);

    if (exists) {
      const [fileName, ipfsCid, uploader, uploadTime, verified] = await contract.verifyDocument(testHash);
      console.log("\n   ✅ Document details:");
      console.log("   ├─ File Name:", fileName);
      console.log("   ├─ IPFS CID:", ipfsCid);
      console.log("   ├─ Uploader:", uploader);
      console.log("   ├─ Upload Time:", new Date(uploadTime.toNumber() * 1000).toLocaleString());
      console.log("   └─ Verified:", verified);
    }

  } catch (error) {
    console.error("\n❌ Lỗi:", error.message);
  }

  console.log("\n" + "─".repeat(60));
  console.log("✅ Hoàn tất!\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
