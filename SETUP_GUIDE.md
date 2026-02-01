# Hệ Thống Xác Thực Tài Liệu Blockchain

Dự án xác thực tài liệu sử dụng Ethereum Blockchain và IPFS.

## Task 1.1: Khởi tạo dự án Hardhat ✅

### Đã hoàn thành:
- ✅ Khởi tạo dự án Node.js
- ✅ Cài đặt Hardhat và các dependencies
- ✅ Tạo file cấu hình `hardhat.config.js` với hỗ trợ Ethereum Holesky Testnet
- ✅ Tạo file `.env` và `.env.example` để quản lý Private Key an toàn
- ✅ Cập nhật `.gitignore` để bảo vệ thông tin nhạy cảm

## Cấu trúc thư mục

```
BlockChain_XacThucTaiLieu/
├── contracts/          # Smart contracts Solidity
├── scripts/            # Scripts deploy và tương tác
├── test/              # Test cases
├── hardhat.config.js  # Cấu hình Hardhat
├── .env               # Biến môi trường (không commit)
├── .env.example       # Template cho .env
└── .gitignore         # Ignore files
```

## Hướng dẫn cấu hình Private Key

### Bước 1: Lấy Private Key từ Metamask
1. Mở ví Metamask
2. Click vào menu 3 chấm > **Account Details**
3. Click **Show Private Key**
4. Nhập password và copy private key

### Bước 2: Cập nhật file .env
Mở file `.env` và điền private key của bạn (KHÔNG có prefix "0x"):

```env
PRIVATE_KEY=abc123def456...  # Thay bằng private key thực của bạn
```

⚠️ **CẢNH BÁO:** KHÔNG BAO GIỜ chia sẻ file `.env` hoặc commit lên Git!

### Bước 3: Lấy Holesky Testnet ETH
Truy cập Holesky Faucet để nhận ETH test:
- https://holesky-faucet.pk910.de/
- https://faucet.quicknode.com/ethereum/holesky

### Bước 4: Cấu hình Metamask cho Holesky Testnet

**Thông tin mạng:**
- **Network Name:** Holesky Testnet
- **RPC URL:** https://ethereum-holesky.publicnode.com
- **Chain ID:** 17000
- **Currency Symbol:** ETH
- **Block Explorer:** https://holesky.etherscan.io

## Kiểm tra cài đặt

Chạy lệnh sau để kiểm tra:

```bash
npx hardhat help
```

Nếu thành công, bạn sẽ thấy danh sách các lệnh Hardhat có sẵn.

## Các lệnh Hardhat hữu ích

```bash
# Compile contracts
npx hardhat compile

# Chạy local blockchain node
npx hardhat node

# Chạy tests
npx hardhat test

# Deploy contract lên Holesky
npx hardhat run scripts/deploy.js --network holesky
```

## Tiếp theo: Task 1.2

Viết Smart Contract `DocumentRegistry.sol` trong folder `contracts/`
