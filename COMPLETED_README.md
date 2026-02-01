# 🎉 HỆ THỐNG XÁC THỰC TÀI LIỆU - HOÀN THÀNH 100%

Hệ thống xác thực tài liệu sử dụng **Blockchain** và **IPFS** - Không sử dụng database truyền thống.

---

## 📊 TRẠNG THÁI DỰ ÁN

### ✅ GIAI ĐOẠN 1: SMART CONTRACT (100%)
- ✅ Task 1.1: Khởi tạo Hardhat
- ✅ Task 1.2: Viết Smart Contract DocumentRegistry
- ✅ Task 1.3: Viết Getters (verifyDocument, getMyDocuments)
- ✅ Task 1.4: Script Deploy

**Contract Address:** `0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21`  
**Network:** Ethereum Hoodi Testnet (Chain ID: 560048)  
**Explorer:** https://light-hoodi.beaconcha.in/address/0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21

### ✅ GIAI ĐOẠN 2: BACKEND (100%)
- ✅ Task 2.1: Khởi tạo Server Express + CORS
- ✅ Task 2.2: Tích hợp Pinata & Tính Hash SHA-256

**API Endpoints:**
- `GET /api/health` - Health check
- `POST /api/upload` - Upload file, tính hash, upload IPFS
- `POST /api/hash` - Chỉ tính hash (cho verify)

### ✅ GIAI ĐOẠN 3: FRONTEND (100%)
- ✅ Task 3.1: Setup React + Vite + TailwindCSS + Ethers
- ✅ Task 3.2: Component WalletConnect
- ✅ Task 3.3: Component UploadDocument
- ✅ Task 3.4: Component MyDocuments
- ✅ Task 3.5: Component VerifyDocument

---

## 🚀 HƯỚNG DẪN CHẠY HỆ THỐNG

### Yêu cầu:
- ✅ Node.js đã cài
- ✅ Metamask extension
- ✅ ETH test trên Hoodi Testnet

### Bước 1: Chạy Backend

Mở Terminal 1:
```bash
cd backend
npm start
```

Output mong đợi:
```
✅ Pinata API Keys: Đã cấu hình
🚀 Backend Server đã khởi động!
📍 Server: http://localhost:5000
```

### Bước 2: Chạy Frontend

Mở Terminal 2:
```bash
cd frontend
npm run dev
```

Output mong đợi:
```
VITE ready in XXX ms
➜  Local:   http://localhost:5173/
```

### Bước 3: Truy cập ứng dụng

Mở trình duyệt và vào: **http://localhost:5173/**

### Bước 4: Kết nối Metamask

1. Click nút **"🦊 Connect Wallet"**
2. Chọn account trong Metamask
3. Metamask sẽ tự động thêm/chuyển sang **Hoodi Testnet**
4. Approve kết nối

Nếu Metamask không có ETH test:
- Vào https://holesky-faucet.pk910.de/
- Request ETH test về địa chỉ ví của bạn

---

## 🎯 HƯỚNG DẪN SỬ DỤNG

### 1. Upload Tài Liệu

1. Click tab **"📤 Upload"**
2. Click vào vùng "Click để chọn file"
3. Chọn file từ máy tính (PDF, DOCX, TXT, v.v.)
4. Click **"🚀 Upload & Lưu lên Blockchain"**

**Quy trình tự động:**
- ✅ File được upload lên Backend
- ✅ Backend tính mã băm SHA-256
- ✅ Backend upload file lên IPFS (Pinata)
- ✅ Frontend ghi hash + CID lên Blockchain
- ✅ Metamask popup để confirm transaction
- ✅ Đợi transaction được confirm (~ vài giây)

**Kết quả:**
- 🎉 Thông báo thành công
- 🔗 Link xem transaction trên Explorer

### 2. Xem Tài Liệu Của Tôi

1. Click tab **"📁 Tài liệu của tôi"**
2. Danh sách tài liệu tự động load từ Blockchain

**Thông tin hiển thị:**
- Số thứ tự
- Tên file gốc
- Mã Hash (SHA-256 rút gọn)
- Ngày giờ upload
- Nút **"Xem"** - mở file từ IPFS

### 3. Xác Thực Tài Liệu

1. Click tab **"🔍 Xác thực"**
2. Upload file cần kiểm tra
3. Click **"🔍 Xác Thực Tài Liệu"**

**Kết quả có thể:**

**✅ TÀI LIỆU HỢP LỆ** (màu xanh)
- Tên file gốc
- Người đăng (địa chỉ ví)
- Ngày đăng
- Mã Hash
- Link xem file trên IPFS

**❌ TÀI LIỆU KHÔNG HỢP LỆ** (màu đỏ)
- File không tồn tại trong hệ thống
- Hoặc file đã bị chỉnh sửa (hash khác)

---

## 🏗️ KIẾN TRÚC HỆ THỐNG

```
┌─────────────────────────────────────────────────────┐
│              FRONTEND (React + Vite)                │
│                 http://localhost:5173               │
│  - WalletConnect: Kết nối Metamask                 │
│  - UploadDocument: Upload + ghi Blockchain         │
│  - MyDocuments: Hiển thị danh sách                 │
│  - VerifyDocument: Xác thực file                   │
└───────────────┬─────────────────────┬───────────────┘
                │                     │
        ┌───────▼─────────┐   ┌──────▼──────────┐
        │  BACKEND API    │   │  METAMASK       │
        │  (Node.js)      │   │  (Web3)         │
        │  localhost:5000 │   │                 │
        └───────┬─────────┘   └──────┬──────────┘
                │                    │
        ┌───────▼─────────┐   ┌──────▼──────────────────┐
        │  PINATA API     │   │  SMART CONTRACT        │
        │  (IPFS)         │   │  (Hoodi Testnet)       │
        │  Upload files   │   │  0x9eD3...Bd21         │
        │  Return CID     │   │  Lưu Hash + CID        │
        └─────────────────┘   └────────────────────────┘
```

---

## 📂 CẤU TRÚC DỰ ÁN

```
BlockChain_XacThucTaiLieu/
│
├── contracts/
│   └── DocumentRegistry.sol         # Smart Contract chính
│
├── scripts/
│   ├── deploy.js                    # Deploy contract
│   ├── test-contract.js             # Test contract
│   └── check-account.js             # Kiểm tra account
│
├── test/
│   └── DocumentRegistry.test.js     # Unit tests (15/15 passed)
│
├── backend/
│   ├── server.js                    # Express server
│   ├── .env                         # Pinata API keys
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── WalletConnect.jsx
│   │   │   ├── UploadDocument.jsx
│   │   │   ├── MyDocuments.jsx
│   │   │   └── VerifyDocument.jsx
│   │   ├── utils/
│   │   │   └── contractABI.json     # ABI từ contract
│   │   ├── config.js                # Contract address, network config
│   │   ├── App.jsx                  # Main app
│   │   └── index.css                # TailwindCSS
│   └── package.json
│
├── deployments/
│   └── hoodi-deployment.json        # Thông tin deploy
│
├── abi/
│   └── DocumentRegistry.json        # ABI export
│
├── .env                             # Private key & API keys
├── hardhat.config.js                # Hardhat config
└── package.json
```

---

## 🔒 BẢO MẬT

### ⚠️ QUAN TRỌNG:

1. **KHÔNG BAO GIỜ** commit file `.env` lên Git
2. **KHÔNG BAO GIỜ** chia sẻ Private Key
3. **KHÔNG BAO GIỜ** dùng ví này cho Mainnet
4. Private Key trong project này CHỈ dùng cho Testnet

### Files đã được .gitignore:
- `.env` (cả root và backend)
- `node_modules/`
- `cache/`, `artifacts/`
- Private keys, API keys

---

## 🧪 TESTING

### Test Smart Contract:
```bash
npm test
```
Kết quả: **15/15 tests passed** ✅

### Test Backend API:
```bash
cd backend
node test-api.js
```

### Test Contract trên Blockchain:
```bash
npx hardhat run scripts/test-contract.js --network hoodi
```

---

## 📝 THÔNG TIN KỸ THUẬT

### Smart Contract:
- **Language:** Solidity 0.8.20
- **Network:** Ethereum Hoodi Testnet
- **Chain ID:** 560048 (0x88bb0)
- **Address:** 0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21
- **Functions:**
  - `addDocument(hash, ipfsCid, fileName)` - Thêm tài liệu
  - `verifyDocument(hash)` - Xác thực tài liệu
  - `getMyDocuments()` - Lấy danh sách tài liệu
  - `documentExists(hash)` - Kiểm tra tồn tại

### Backend API:
- **Framework:** Express.js
- **Port:** 5000
- **CORS:** Enabled cho localhost
- **File Size Limit:** 50MB
- **Pinata:** Upload IPFS
- **Hash Algorithm:** SHA-256

### Frontend:
- **Framework:** React 18 + Vite
- **Styling:** TailwindCSS
- **Web3:** Ethers.js v5
- **HTTP Client:** Axios

### IPFS (Pinata):
- **Gateway:** https://gateway.pinata.cloud/ipfs/
- **API:** https://api.pinata.cloud/
- **Storage:** Decentralized file storage

---

## 🔗 LINKS QUAN TRỌNG

### Network:
- **RPC URL:** https://0xrpc.io/hoodi
- **Chain ID:** 560048
- **Explorer:** https://light-hoodi.beaconcha.in
- **Faucet:** https://holesky-faucet.pk910.de/

### Contract:
- **Address:** 0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21
- **View on Explorer:** https://light-hoodi.beaconcha.in/address/0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21

### Pinata:
- **Dashboard:** https://app.pinata.cloud/
- **Gateway:** https://gateway.pinata.cloud/ipfs/

---

## 🐛 TROUBLESHOOTING

### Frontend không kết nối được Metamask:
- Kiểm tra đã cài Metamask chưa
- Refresh trang và thử lại
- Kiểm tra console có lỗi không

### Transaction failed:
- Kiểm tra có đủ ETH để trả gas không
- Kiểm tra đã switch sang Hoodi Testnet chưa
- Đợi vài giây và thử lại

### Backend không upload được IPFS:
- Kiểm tra file `backend/.env` có Pinata API keys không
- Restart backend server
- Kiểm tra file size < 50MB

### "Document already exists":
- File này đã được upload rồi
- Upload file khác hoặc chỉnh sửa file

---

## 🎊 CHÚC MỪNG!

Hệ thống đã hoàn thành và sẵn sàng sử dụng!

**Các chức năng đã implement:**
- ✅ Upload tài liệu lên IPFS + Blockchain
- ✅ Xem danh sách tài liệu của mình
- ✅ Xác thực tài liệu (verify)
- ✅ Download file từ IPFS
- ✅ Kết nối Metamask wallet
- ✅ Tự động switch network

**Công nghệ sử dụng:**
- ✅ Smart Contract: Solidity
- ✅ Blockchain: Ethereum Hoodi Testnet
- ✅ Storage: IPFS (Pinata)
- ✅ Backend: Node.js + Express
- ✅ Frontend: React + Vite + TailwindCSS
- ✅ Web3: Ethers.js

**Made with ❤️ by Blockchain Team**

---

## 📞 HỖ TRỢ

Nếu gặp vấn đề, kiểm tra:
1. Console log trong trình duyệt (F12)
2. Terminal Backend có lỗi không
3. Metamask có connect đúng network không
4. Có đủ ETH test không

**Happy Coding! 🚀**
