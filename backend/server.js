require('dotenv').config();
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Cho phép mọi domain truy cập (để dev)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cấu hình Multer - sử dụng memoryStorage để lưu file trong RAM
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // Giới hạn 50MB
  },
});

// Kiểm tra Pinata API Keys
const PINATA_API_KEY = process.env.PINATA_API_KEY;
const PINATA_SECRET_API_KEY = process.env.PINATA_SECRET_API_KEY;

if (!PINATA_API_KEY || !PINATA_SECRET_API_KEY) {
  console.warn('⚠️  CẢNH BÁO: Pinata API Keys chưa được cấu hình trong .env!');
  console.warn('   Vui lòng thêm PINATA_API_KEY và PINATA_SECRET_API_KEY');
}

// ==================== ROUTES ====================

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Backend API cho Hệ thống Xác thực Tài liệu',
    version: '1.0.0',
    endpoints: {
      upload: 'POST /api/upload',
      health: 'GET /api/health',
    },
  });
});

// Health check
app.get('/api/health', (req, res) => {
  const pinataConfigured = !!(PINATA_API_KEY && PINATA_SECRET_API_KEY);
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    pinataConfigured,
  });
});

/**
 * API Upload File
 * POST /api/upload
 * 
 * Chức năng:
 * 1. Nhận file từ client
 * 2. Tính mã băm SHA-256
 * 3. Upload lên IPFS qua Pinata
 * 4. Trả về fileHash và ipfsHash (CID)
 */
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    console.log('\n📤 Nhận request upload file...');

    // Kiểm tra có file không
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'Không có file được upload',
      });
    }

    const file = req.file;
    console.log(`📄 File: ${file.originalname} (${(file.size / 1024).toFixed(2)} KB)`);

    // ============================================
    // BƯỚC 1: TÍNH MÃ BĂM SHA-256
    // ============================================
    console.log('🔐 Đang tính mã băm SHA-256...');
    
    const hash = crypto.createHash('sha256');
    hash.update(file.buffer);
    const fileHash = hash.digest('hex');
    
    console.log(`✅ File Hash (SHA-256): ${fileHash}`);

    // ============================================
    // BƯỚC 2: UPLOAD LÊN IPFS QUA PINATA
    // ============================================
    console.log('☁️  Đang upload lên IPFS (Pinata)...');

    // Kiểm tra API keys
    if (!PINATA_API_KEY || !PINATA_SECRET_API_KEY) {
      return res.status(500).json({
        success: false,
        error: 'Pinata API keys chưa được cấu hình',
        fileHash, // Vẫn trả về hash để test
      });
    }

    // Tạo FormData để upload
    const formData = new FormData();
    formData.append('file', file.buffer, {
      filename: file.originalname,
      contentType: file.mimetype,
    });

    // Metadata cho file trên Pinata (optional)
    const metadata = JSON.stringify({
      name: file.originalname,
      keyvalues: {
        uploadedAt: new Date().toISOString(),
        fileHash: fileHash,
        originalSize: file.size,
      },
    });
    formData.append('pinataMetadata', metadata);

    // Options cho Pinata (optional)
    const options = JSON.stringify({
      cidVersion: 1, // Sử dụng CIDv1
    });
    formData.append('pinataOptions', options);

    // Gọi Pinata API
    const pinataResponse = await axios.post(
      'https://api.pinata.cloud/pinning/pinFileToIPFS',
      formData,
      {
        maxBodyLength: Infinity,
        headers: {
          'Content-Type': `multipart/form-data; boundary=${formData._boundary}`,
          pinata_api_key: PINATA_API_KEY,
          pinata_secret_api_key: PINATA_SECRET_API_KEY,
        },
      }
    );

    const ipfsHash = pinataResponse.data.IpfsHash; // CID
    console.log(`✅ IPFS CID: ${ipfsHash}`);
    console.log(`🔗 Gateway URL: https://gateway.pinata.cloud/ipfs/${ipfsHash}`);

    // ============================================
    // BƯỚC 3: TRẢ VỀ KẾT QUẢ
    // ============================================
    const response = {
      success: true,
      data: {
        fileName: file.originalname,
        fileSize: file.size,
        mimeType: file.mimetype,
        fileHash: fileHash,        // SHA-256 hash để lưu trên blockchain
        ipfsHash: ipfsHash,        // CID để truy cập file trên IPFS
        ipfsUrl: `https://gateway.pinata.cloud/ipfs/${ipfsHash}`,
        timestamp: new Date().toISOString(),
      },
    };

    console.log('✅ Upload thành công!\n');
    res.json(response);

  } catch (error) {
    console.error('❌ Lỗi khi upload:', error.message);
    
    // Log chi tiết lỗi từ Pinata
    if (error.response) {
      console.error('Pinata Error:', error.response.data);
    }

    res.status(500).json({
      success: false,
      error: 'Lỗi khi xử lý upload',
      details: error.message,
    });
  }
});

/**
 * API Tính Hash (không upload lên IPFS)
 * POST /api/hash
 * 
 * Dùng cho chức năng verify - chỉ tính hash để so sánh
 */
app.post('/api/hash', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'Không có file được upload',
      });
    }

    // Tính SHA-256
    const hash = crypto.createHash('sha256');
    hash.update(req.file.buffer);
    const fileHash = hash.digest('hex');

    console.log(`🔐 Tính hash cho: ${req.file.originalname}`);
    console.log(`   Hash: ${fileHash}`);

    res.json({
      success: true,
      data: {
        fileName: req.file.originalname,
        fileHash: fileHash,
        timestamp: new Date().toISOString(),
      },
    });

  } catch (error) {
    console.error('❌ Lỗi khi tính hash:', error.message);
    res.status(500).json({
      success: false,
      error: 'Lỗi khi tính hash',
      details: error.message,
    });
  }
});

// ==================== ERROR HANDLING ====================

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint không tồn tại',
    path: req.path,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('❌ Unhandled Error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    details: err.message,
  });
});

// ==================== START SERVER ====================

app.listen(PORT, () => {
  console.log('\n' + '='.repeat(60));
  console.log('🚀 Backend Server đã khởi động!');
  console.log('='.repeat(60));
  console.log(`📍 Server: http://localhost:${PORT}`);
  console.log(`📋 Health: http://localhost:${PORT}/api/health`);
  console.log(`📤 Upload: POST http://localhost:${PORT}/api/upload`);
  console.log(`🔐 Hash:   POST http://localhost:${PORT}/api/hash`);
  console.log('='.repeat(60));
  
  if (PINATA_API_KEY && PINATA_SECRET_API_KEY) {
    console.log('✅ Pinata API Keys: Đã cấu hình');
  } else {
    console.log('⚠️  Pinata API Keys: Chưa cấu hình!');
    console.log('   Vui lòng thêm vào file .env:');
    console.log('   PINATA_API_KEY=your_api_key');
    console.log('   PINATA_SECRET_API_KEY=your_secret_key');
  }
  console.log('='.repeat(60) + '\n');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Đang tắt server...');
  process.exit(0);
});
