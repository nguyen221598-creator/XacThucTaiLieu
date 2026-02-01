# 📦 HƯỚNG DẪN CÀI ĐẶT - Hệ Thống Xác Thực Tài Liệu Blockchain

## 📋 YÊU CẦU HỆ THỐNG

### Phần mềm cần cài đặt:
1. **Node.js** (v18.0.0 trở lên)
   - Tải tại: https://nodejs.org/
   - Kiểm tra: `node --version`

2. **Git** (để clone code)
   - Tải tại: https://git-scm.com/
   - Kiểm tra: `git --version`

3. **Metamask Extension** (trên Chrome/Firefox/Edge)
   - Tải tại: https://metamask.io/

---

## 🚀 CÁC BƯỚC CÀI ĐẶT

### Bước 1: Clone hoặc Copy code về máy

```bash
# Nếu dùng Git:
git clone <repository-url>
cd BlockChain_XacThucTaiLieu

# Hoặc: Copy toàn bộ thư mục BlockChain_XacThucTaiLieu vào máy
```

### Bước 2: Cài đặt dependencies cho Root Project (Smart Contract)

```bash
# Mở terminal tại thư mục gốc
cd BlockChain_XacThucTaiLieu

# Cài đặt packages
npm install
```

### Bước 3: Cài đặt dependencies cho Backend

```bash
# Di chuyển vào thư mục backend
cd backend

# Cài đặt packages
npm install

# Quay lại thư mục gốc
cd ..
```

### Bước 4: Cài đặt dependencies cho Frontend

```bash
# Di chuyển vào thư mục frontend
cd frontend

# Cài đặt packages
npm install

# Quay lại thư mục gốc
cd ..
```

---

## ⚙️ CẤU HÌNH ENVIRONMENT

### Bước 5: Tạo file .env cho Root Project

Tạo file `.env` trong thư mục gốc `BlockChain_XacThucTaiLieu/`:

```env
# Ethereum Hoodi Testnet RPC URL
HOODI_RPC_URL=https://0xrpc.io/hoodi

# Celo Sepolia Testnet RPC URL
CELO_SEPOLIA_RPC_URL=https://rpc.ankr.com/celo_sepolia

# Private Key của ví Metamask (KHÔNG BAO GIỜ CHIA SẺ!)
# Lấy từ Metamask: Account Details > Export Private Key
PRIVATE_KEY=your_private_key_here

# Etherscan API Key (optional)
ETHERSCAN_API_KEY=

# Pinata API Credentials
PINATA_API_KEY=your_pinata_api_key
PINATA_API_SECRET=your_pinata_api_secret
PINATA_JWT=your_pinata_jwt_token
```

### Bước 6: Tạo file .env cho Backend

Tạo file `.env` trong thư mục `backend/`:

```env
# Server Port
PORT=5000

# Pinata API Credentials (giống file .env gốc)
PINATA_API_KEY=your_pinata_api_key
PINATA_SECRET_API_KEY=your_pinata_api_secret
PINATA_JWT=your_pinata_jwt_token
```

---

## 🔑 LẤY THÔNG TIN CẦN THIẾT

### A. Lấy Private Key từ Metamask
1. Mở Metamask
2. Click vào 3 chấm > Account Details
3. Click "Export Private Key"
4. Nhập password Metamask
5. Copy private key (KHÔNG CHIA SẺ!)

### B. Lấy Pinata API Keys
1. Đăng ký tại: https://app.pinata.cloud/
2. Vào: API Keys > New Key
3. Tạo key với quyền `pinFileToIPFS`
4. Copy: API Key, API Secret, JWT

### C. Lấy CELO Test Token (để trả gas fee)
1. Vào: https://faucet.celo.org/alfajores
2. Nhập địa chỉ ví Metamask
3. Request CELO test token

### D. Thêm Celo Sepolia vào Metamask
1. Vào: https://chainlist.org/
2. Tìm "Celo Sepolia"
3. Click "Add to Metamask"

Hoặc thêm thủ công:
- **Network Name:** Celo Sepolia Testnet
- **RPC URL:** https://rpc.ankr.com/celo_sepolia
- **Chain ID:** 11142220
- **Currency Symbol:** CELO
- **Block Explorer:** https://celo-alfajores.celoscan.io

---

## 🔨 COMPILE VÀ DEPLOY CONTRACT (Nếu cần deploy mới)

### Compile Smart Contract:
```bash
npm run compile
```

### Deploy lên Celo Sepolia:
```bash
npm run deploy:celo
```

### Sau khi deploy, cập nhật Contract Address:
1. Mở file `frontend/src/config.js`
2. Cập nhật `CONTRACT_ADDRESS` với địa chỉ contract mới

---

## ✅ KIỂM TRA CÀI ĐẶT

Chạy lệnh sau để kiểm tra mọi thứ đã sẵn sàng:

```bash
# Kiểm tra account trên Celo Sepolia
npm run check:celo
```

Output mong đợi:
```
📡 Network Information:
   ├─ Network Name: celoSepolia
   ├─ Chain ID: 11142220

👤 Account Information:
   ├─ Address: 0x...
   └─ Balance: X.XX ETH
```

---

## 📁 CẤU TRÚC THƯ MỤC

```
BlockChain_XacThucTaiLieu/
├── .env                    # Config root (Private key, Pinata)
├── hardhat.config.js       # Hardhat configuration
├── package.json            # Root dependencies
├── contracts/              # Smart contracts
│   └── DocumentRegistry.sol
├── scripts/                # Deploy & interact scripts
├── test/                   # Test files
├── backend/                # Express API server
│   ├── .env               # Backend config
│   ├── server.js          # Main server file
│   └── package.json
└── frontend/               # React frontend
    ├── src/
    │   ├── config.js      # Contract address & network
    │   ├── components/    # React components
    │   └── utils/         # ABI files
    └── package.json
```

---

## ❓ TROUBLESHOOTING

### Lỗi: "Cannot find module"
```bash
# Xóa node_modules và cài lại
rm -rf node_modules
npm install
```

### Lỗi: "insufficient funds"
- Cần lấy thêm CELO test token từ faucet

### Lỗi: "nonce too high"
- Vào Metamask > Settings > Advanced > Clear activity tab data

### Lỗi Pinata "API Keys not configured"
- Kiểm tra lại file `backend/.env` đã có đầy đủ PINATA_API_KEY và PINATA_SECRET_API_KEY

---

## 📞 THÔNG TIN LIÊN HỆ

- **Contract Address:** `0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21`
- **Network:** Celo Sepolia Testnet (Chain ID: 11142220)
- **Explorer:** https://celo-alfajores.celoscan.io/address/0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21

---

✅ **Sau khi hoàn thành các bước trên, xem file `HUONG_DAN_CHAY.md` để chạy ứng dụng!**
