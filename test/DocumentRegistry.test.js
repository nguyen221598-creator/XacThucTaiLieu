const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DocumentRegistry", function () {
  let documentRegistry;
  let owner;
  let addr1;
  let addr2;

  // Deploy contract trước mỗi test
  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const DocumentRegistry = await ethers.getContractFactory("DocumentRegistry");
    documentRegistry = await DocumentRegistry.deploy();
    await documentRegistry.deployed();
  });

  describe("Deployment", function () {
    it("Nên deploy contract thành công", async function () {
      expect(documentRegistry.address).to.be.properAddress;
    });
  });

  describe("addDocument", function () {
    it("Nên thêm tài liệu mới thành công", async function () {
      const hash = "abc123hash456";
      const ipfsCid = "QmTest123456789";
      const fileName = "test-document.pdf";

      await expect(documentRegistry.addDocument(hash, ipfsCid, fileName))
        .to.emit(documentRegistry, "DocumentAdded");
    });

    it("Nên lưu thông tin tài liệu chính xác", async function () {
      const hash = "test-hash-123";
      const ipfsCid = "QmTestCID123";
      const fileName = "my-file.pdf";

      await documentRegistry.addDocument(hash, ipfsCid, fileName);

      const doc = await documentRegistry.documents(hash);
      expect(doc.hash).to.equal(hash);
      expect(doc.ipfsCid).to.equal(ipfsCid);
      expect(doc.fileName).to.equal(fileName);
      expect(doc.uploader).to.equal(owner.address);
      expect(doc.uploadTime).to.be.gt(0);
    });

    it("Không cho phép hash trùng lặp", async function () {
      const hash = "duplicate-hash";
      const ipfsCid = "QmTestCID";
      const fileName = "file.pdf";

      await documentRegistry.addDocument(hash, ipfsCid, fileName);

      await expect(
        documentRegistry.addDocument(hash, "QmAnotherCID", "another-file.pdf")
      ).to.be.revertedWith("Tai lieu voi hash nay da ton tai!");
    });

    it("Không cho phép hash rỗng", async function () {
      await expect(
        documentRegistry.addDocument("", "QmTestCID", "file.pdf")
      ).to.be.revertedWith("Hash khong duoc rong");
    });

    it("Không cho phép IPFS CID rỗng", async function () {
      await expect(
        documentRegistry.addDocument("test-hash", "", "file.pdf")
      ).to.be.revertedWith("IPFS CID khong duoc rong");
    });

    it("Không cho phép tên file rỗng", async function () {
      await expect(
        documentRegistry.addDocument("test-hash", "QmTestCID", "")
      ).to.be.revertedWith("Ten file khong duoc rong");
    });
  });

  describe("verifyDocument", function () {
    it("Nên trả về thông tin đúng cho tài liệu tồn tại", async function () {
      const hash = "verify-test-hash";
      const ipfsCid = "QmVerifyTest123";
      const fileName = "verify-file.pdf";

      await documentRegistry.addDocument(hash, ipfsCid, fileName);

      const result = await documentRegistry.verifyDocument(hash);
      expect(result.fileName).to.equal(fileName);
      expect(result.ipfsCid).to.equal(ipfsCid);
      expect(result.uploader).to.equal(owner.address);
      expect(result.exists).to.be.true;
    });

    it("Nên trả về exists=false cho tài liệu không tồn tại", async function () {
      const result = await documentRegistry.verifyDocument("nonexistent-hash");
      expect(result.exists).to.be.false;
      expect(result.fileName).to.equal("");
      expect(result.ipfsCid).to.equal("");
      expect(result.uploader).to.equal(ethers.constants.AddressZero);
    });
  });

  describe("getMyDocuments", function () {
    it("Nên trả về danh sách tài liệu của user", async function () {
      await documentRegistry.connect(addr1).addDocument("hash1", "CID1", "file1.pdf");
      await documentRegistry.connect(addr1).addDocument("hash2", "CID2", "file2.pdf");

      const docs = await documentRegistry.connect(addr1).getMyDocuments();
      expect(docs.length).to.equal(2);
      expect(docs[0].fileName).to.equal("file1.pdf");
      expect(docs[1].fileName).to.equal("file2.pdf");
    });

    it("Nên trả về mảng rỗng nếu user chưa upload gì", async function () {
      const docs = await documentRegistry.connect(addr1).getMyDocuments();
      expect(docs.length).to.equal(0);
    });

    it("Nên chỉ trả về tài liệu của chính user đó", async function () {
      await documentRegistry.connect(addr1).addDocument("hash1", "CID1", "file1.pdf");
      await documentRegistry.connect(addr2).addDocument("hash2", "CID2", "file2.pdf");

      const docsAddr1 = await documentRegistry.connect(addr1).getMyDocuments();
      const docsAddr2 = await documentRegistry.connect(addr2).getMyDocuments();

      expect(docsAddr1.length).to.equal(1);
      expect(docsAddr2.length).to.equal(1);
      expect(docsAddr1[0].fileName).to.equal("file1.pdf");
      expect(docsAddr2[0].fileName).to.equal("file2.pdf");
    });
  });

  describe("getUserDocumentCount", function () {
    it("Nên trả về số lượng tài liệu chính xác", async function () {
      await documentRegistry.connect(addr1).addDocument("hash1", "CID1", "file1.pdf");
      await documentRegistry.connect(addr1).addDocument("hash2", "CID2", "file2.pdf");
      await documentRegistry.connect(addr1).addDocument("hash3", "CID3", "file3.pdf");

      const count = await documentRegistry.getUserDocumentCount(addr1.address);
      expect(count).to.equal(3);
    });
  });

  describe("documentExists", function () {
    it("Nên trả về true cho tài liệu tồn tại", async function () {
      const hash = "exists-test-hash";
      await documentRegistry.addDocument(hash, "CID", "file.pdf");

      const exists = await documentRegistry.documentExists(hash);
      expect(exists).to.be.true;
    });

    it("Nên trả về false cho tài liệu không tồn tại", async function () {
      const exists = await documentRegistry.documentExists("nonexistent");
      expect(exists).to.be.false;
    });
  });
});
