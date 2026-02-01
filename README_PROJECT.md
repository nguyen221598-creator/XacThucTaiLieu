# 🔐 Hệ Thống Xác Thực Tài Liệu Blockchain

Dự án xác thực tài liệu sử dụng **Ethereum Blockchain** và **IPFS** - Không sử dụng database truyền thống.

## 📋 Tổng quan

Hệ thống cho phép:
- ✅ Upload tài liệu lên IPFS
- ✅ Lưu hash SHA-256 trên Blockchain
- ✅ Xác thực tính toàn vẹn của tài liệu
- ✅ Không thể chỉnh sửa hoặc xóa sau khi lưu
- ✅ Minh bạch và công khai

## 🏗️ Kiến trúc

```
Frontend (React)
    ↓
Backend (Node.js + Express)
    ↓
IPFS (Pinata) + Smart Contract (Ethereum)
```

## 🛠️ Công nghệ

- **Smart Contract:** Solidity 0.8.20
- **Blockchain:** Ethereum Holesky Testnet
- **Dev Framework:** Hardhat
- **Storage:** IPFS (Pinata)
- **Backend:** Node.js, Express
- **Frontend:** ReactJS, Ethers.js

## 📁 Cấu trúc dự án

```
BlockChain_XacThucTaiLieu/
├── contracts/
│   └── DocumentRegistry.sol      # Smart Contract chính
├── scripts/
│   ├── deploy.js                 # Script deploy
│   ├── interact.js               # Script test contract
│   └── check-account.js          # Kiểm tra account
├── test/
│   └── DocumentRegistry.test.js  # Unit tests
├── hardhat.config.js             # Cấu hình Hardhat
├── .env                          # Biến môi trường (private key)
└── package.json                  # Dependencies
```

## 🚀 Quick Start

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Cấu hình .env
```env
PRIVATE_KEY=your_metamask_private_key_without_0x
HOLESKY_RPC_URL=https://ethereum-holesky.publicnode.com
ETHERSCAN_API_KEY=your_etherscan_api_key_optional
```

### 3. Compile contracts
```bash
npm run compile
```

### 4. Run tests
```bash
npm test
```

### 5. Deploy (Local testing)
**Terminal 1:**
```bash
npm run node
```

**Terminal 2:**
```bash
npm run deploy:local
npm run interact:local
```

### 6. Deploy lên Holesky Testnet
```bash
# Kiểm tra account trước
npm run check

# Deploy
npm run deploy:holesky

# Test contract
npm run interact:holesky
```

## 📜 Smart Contract

### Struct Document
```solidity
struct Document {
    string hash;        // SHA-256 hash
    string ipfsCid;     // IPFS CID
    string fileName;    // Tên file
    uint256 uploadTime; // Timestamp
    address uploader;   // Địa chỉ người upload
}
```

### Các hàm chính

#### addDocument
```solidity
function addDocument(string hash, string ipfsCid, string fileName)
```
Thêm tài liệu mới vào blockchain.

#### verifyDocument
```solidity
function verifyDocument(string hash) 
    returns (fileName, ipfsCid, uploader, uploadTime, exists)
```
Xác thực và lấy thông tin tài liệu.

#### getMyDocuments
```solidity
function getMyDocuments() returns (Document[] memory)
```
Lấy tất cả tài liệu của người gọi.

## 🧪 Testing

Chạy full test suite:
```bash
npm test
```

Kết quả: **15/15 tests passed** ✅

## 🌐 Network Configuration

### Holesky Testnet
- **Chain ID:** 17000
- **RPC:** https://ethereum-holesky.publicnode.com
- **Explorer:** https://holesky.etherscan.io
- **Faucet:** https://holesky-faucet.pk910.de/

## 📦 Scripts NPM

```bash
npm run compile          # Compile contracts
npm run test            # Run tests
npm run clean           # Clean artifacts
npm run node            # Chạy local blockchain
npm run check           # Kiểm tra account & balance
npm run deploy:local    # Deploy lên localhost
npm run deploy:holesky  # Deploy lên Holesky
npm run interact:local  # Test contract (local)
npm run interact:holesky # Test contract (Holesky)
```

## 📚 Documentation

- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Hướng dẫn setup ban đầu
- [DEPLOY_GUIDE.md](DEPLOY_GUIDE.md) - Hướng dẫn deploy chi tiết
- [TASK_1.1_COMPLETED.md](TASK_1.1_COMPLETED.md) - Khởi tạo Hardhat
- [TASK_1.2_COMPLETED.md](TASK_1.2_COMPLETED.md) - Smart Contract
- [TASK_1.4_COMPLETED.md](TASK_1.4_COMPLETED.md) - Deploy scripts

## ✅ Tiến độ dự án

### Giai đoạn 1: Smart Contract ✅
- [x] Task 1.1: Khởi tạo Hardhat
- [x] Task 1.2: Viết Smart Contract
- [x] Task 1.3: Viết Getters
- [x] Task 1.4: Script Deploy

### Giai đoạn 2: Backend (Coming next)
- [ ] Task 2.1: Khởi tạo Server Express
- [ ] Task 2.2: Tích hợp Pinata & Tính Hash

### Giai đoạn 3: Frontend (Coming next)
- [ ] Task 3.1: Setup React + Ethers
- [ ] Task 3.2: WalletConnect
- [ ] Task 3.3: Upload Document
- [ ] Task 3.4: My Documents
- [ ] Task 3.5: Verify Document

## 🔒 Bảo mật

- ✅ Private key được lưu trong `.env` (không commit)
- ✅ Smart Contract immutable (không thể sửa)
- ✅ Validation đầy đủ (hash không trùng lặp)
- ✅ Event logging để audit
- ✅ Mã nguồn mở và có thể verify

## 🐛 Troubleshooting

Xem [DEPLOY_GUIDE.md](DEPLOY_GUIDE.md) phần Troubleshooting.

## 📝 License

ISC

## 👥 Author

Sinh viên năm 4 - Dự án Blockchain

---

**Made with ❤️ using Hardhat, Solidity, and IPFS**
