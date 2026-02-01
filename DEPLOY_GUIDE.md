# 🚀 Hướng Dẫn Deploy Smart Contract

## Các phương thức deploy

### 1. Deploy lên Hardhat Network (Local - Để test)

**Bước 1:** Mở terminal thứ nhất và chạy Hardhat node:
```bash
npx hardhat node
```
Node sẽ chạy tại `http://127.0.0.1:8545` và tạo 20 accounts test với mỗi account có 10000 ETH.

**Bước 2:** Mở terminal thứ hai và deploy contract:
```bash
npx hardhat run scripts/deploy.js --network localhost
```

**Bước 3:** Test tương tác với contract:
```bash
npx hardhat run scripts/interact.js --network localhost
```

---

### 2. Deploy lên Holesky Testnet (Public)

⚠️ **YÊU CẦU TRƯỚC KHI DEPLOY:**

#### A. Cấu hình Private Key
1. Mở file `.env`
2. Điền private key của bạn từ Metamask:
```env
PRIVATE_KEY=your_actual_private_key_here
```

#### B. Lấy Holesky ETH Test
Truy cập các faucet sau để nhận ETH test miễn phí:
- https://holesky-faucet.pk910.de/ (PoW Mining - nhiều nhất)
- https://faucet.quicknode.com/ethereum/holesky
- https://cloud.google.com/application/web3/faucet/ethereum/holesky

**Lưu ý:** Cần ít nhất 0.01 ETH để deploy thành công.

#### C. Thêm Holesky Network vào Metamask
- **Network Name:** Holesky Testnet
- **RPC URL:** https://ethereum-holesky.publicnode.com
- **Chain ID:** 17000
- **Currency Symbol:** ETH
- **Block Explorer:** https://holesky.etherscan.io

#### D. Deploy Contract
```bash
npx hardhat run scripts/deploy.js --network holesky
```

**Output mẫu:**
```
🚀 Bắt đầu deploy Smart Contract DocumentRegistry...

📍 Deploying contracts with account: 0x1234...5678
💰 Account balance: 0.5 ETH

⏳ Đang deploy contract...
✅ Contract đã được deploy thành công!

📋 Thông tin Contract:
   ├─ Contract Address: 0xAbCd...EfGh
   ├─ Deployer Address: 0x1234...5678
   ├─ Network: holesky
   └─ Block Number: 1234567

🔗 Transaction Details:
   └─ Transaction Hash: 0x789...abc

⏳ Đợi confirmations...
✅ Đã có 3 block confirmations!

💾 Thông tin deployment đã được lưu vào: deployments/holesky-deployment.json
📄 ABI đã được lưu vào: abi/DocumentRegistry.json

🔍 Xem contract trên Etherscan:
   https://holesky.etherscan.io/address/0xAbCd...EfGh

🎉 DEPLOY HOÀN TẤT!
```

#### E. Test Contract trên Holesky
```bash
npx hardhat run scripts/interact.js --network holesky
```

---

## Verify Contract trên Etherscan (Optional)

### Cách 1: Tự động (nếu có ETHERSCAN_API_KEY trong .env)
Deploy script sẽ tự động verify sau khi deploy thành công.

### Cách 2: Thủ công
```bash
npx hardhat verify --network holesky <CONTRACT_ADDRESS>
```

**Lấy Etherscan API Key:**
1. Đăng ký tại https://etherscan.io/
2. Vào https://etherscan.io/myapikey
3. Tạo API Key mới
4. Thêm vào file `.env`:
```env
ETHERSCAN_API_KEY=your_api_key_here
```

---

## Troubleshooting

### Lỗi: "insufficient funds"
**Nguyên nhân:** Ví không đủ ETH để trả gas fee.
**Giải pháp:** Lấy thêm ETH từ faucet.

### Lỗi: "nonce too high"
**Nguyên nhân:** Metamask cache nonce cũ.
**Giải pháp:** 
- Vào Metamask > Settings > Advanced > Clear activity tab data
- Hoặc reset account

### Lỗi: "replacement fee too low"
**Nguyên nhân:** Đang có transaction pending.
**Giải pháp:** Đợi transaction trước hoàn thành hoặc tăng gas price.

### Lỗi: "cannot estimate gas"
**Nguyên nhân:** Transaction sẽ revert (lỗi logic trong contract).
**Giải pháp:** Kiểm tra lại input và logic contract.

---

## Files được tạo sau khi deploy

```
BlockChain_XacThucTaiLieu/
├── deployments/
│   └── holesky-deployment.json    # Thông tin deployment
├── abi/
│   └── DocumentRegistry.json      # ABI cho Frontend
└── artifacts/                     # Compiled contract artifacts
```

---

## Sử dụng thông tin deployment ở Frontend

Sau khi deploy, file `abi/DocumentRegistry.json` chứa:
- Contract ABI (để gọi functions)
- Contract Address (địa chỉ trên blockchain)
- Transaction Hash

Copy file này vào Frontend project để tương tác với contract.

---

## Next Steps

1. ✅ Deploy contract lên Holesky
2. ✅ Test contract bằng interact.js
3. ✅ Copy contract address và ABI
4. ➡️ Chuyển sang Task 2: Xây dựng Backend với Node.js + Pinata
