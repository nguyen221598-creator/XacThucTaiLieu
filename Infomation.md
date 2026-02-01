PS D:\BlockChain_XacThucTaiLieu> npm run deploy:celo

> blockchain_xacthuctailieu@1.0.0 deploy:celo
> hardhat run scripts/deploy.js --network celoSepolia

[dotenv@17.2.3] injecting env (7) from .env -- tip: ⚙️  specify custom .env file path with { path: '/custom/path/.env' }
[dotenv@17.2.3] injecting env (0) from .env -- tip: 🔄 add secrets lifecycle management: https://dotenvx.com/ops
🚀 Bắt đầu deploy Smart Contract DocumentRegistry...

📍 Deploying contracts with account: 0x60911aa9B53D1f80E2729cF6c2deC8F391Ee8F20
💰 Account balance: 1.0 ETH

⏳ Đang deploy contract...
✅ Contract đã được deploy thành công!

📋 Thông tin Contract:
   ├─ Contract Address: 0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21
   ├─ Deployer Address: 0x60911aa9B53D1f80E2729cF6c2deC8F391Ee8F20
   ├─ Network: celoSepolia
   └─ Block Number: 16571279

🔗 Transaction Details:
   └─ Transaction Hash: 0x4d5cbbacea7fabde374dcefeda3ec5eaab16d53065605284686521175c2a43c1

⏳ Đợi confirmations...
✅ Đã có 3 block confirmations!

💾 Thông tin deployment đã được lưu vào: D:\BlockChain_XacThucTaiLieu\deployments\celoSepolia-deployment.json
📄 ABI đã được lưu vào: D:\BlockChain_XacThucTaiLieu\abi\DocumentRegistry.json

============================================================
🎉 DEPLOY HOÀN TẤT!
============================================================

📝 Lưu lại địa chỉ contract này để sử dụng ở Frontend:
   0x9eD3028d8eB80a8A22F42Ea06a9A27D8ed94Bd21