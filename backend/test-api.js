const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const API_URL = 'http://localhost:5000';

console.log('🧪 Testing Backend API\n');
console.log('='.repeat(60));

async function testHealthCheck() {
  console.log('\n1️⃣  Test Health Check...');
  try {
    const response = await axios.get(`${API_URL}/api/health`);
    console.log('✅ Status:', response.data.status);
    console.log('   Pinata Configured:', response.data.pinataConfigured);
    return true;
  } catch (error) {
    console.error('❌ Health check failed:', error.message);
    console.error('   Đảm bảo server đang chạy: npm start');
    return false;
  }
}

async function testHashAPI() {
  console.log('\n2️⃣  Test Hash API (tạo file test)...');
  try {
    // Tạo file test tạm thời
    const testContent = 'This is a test file for document verification system.';
    const testFilePath = path.join(__dirname, 'test-file.txt');
    fs.writeFileSync(testFilePath, testContent);

    const formData = new FormData();
    formData.append('file', fs.createReadStream(testFilePath));

    const response = await axios.post(`${API_URL}/api/hash`, formData, {
      headers: formData.getHeaders(),
    });

    console.log('✅ Success!');
    console.log('   File Name:', response.data.data.fileName);
    console.log('   File Hash:', response.data.data.fileHash);

    // Xóa file test
    fs.unlinkSync(testFilePath);
    return true;
  } catch (error) {
    console.error('❌ Hash API failed:', error.response?.data || error.message);
    return false;
  }
}

async function testUploadAPI() {
  console.log('\n3️⃣  Test Upload API (với Pinata)...');
  try {
    // Tạo file test
    const testContent = 'Test document for IPFS upload via Pinata.';
    const testFilePath = path.join(__dirname, 'test-document.txt');
    fs.writeFileSync(testFilePath, testContent);

    const formData = new FormData();
    formData.append('file', fs.createReadStream(testFilePath));

    const response = await axios.post(`${API_URL}/api/upload`, formData, {
      headers: formData.getHeaders(),
    });

    if (response.data.success) {
      console.log('✅ Upload thành công!');
      console.log('   File Name:', response.data.data.fileName);
      console.log('   File Hash:', response.data.data.fileHash);
      
      if (response.data.data.ipfsHash) {
        console.log('   IPFS CID:', response.data.data.ipfsHash);
        console.log('   IPFS URL:', response.data.data.ipfsUrl);
        console.log('\n   🔗 Truy cập file tại:');
        console.log('      ' + response.data.data.ipfsUrl);
      } else {
        console.log('   ⚠️  Không upload lên IPFS (Pinata chưa cấu hình)');
      }
    }

    // Xóa file test
    fs.unlinkSync(testFilePath);
    return true;
  } catch (error) {
    console.error('❌ Upload API failed:', error.response?.data || error.message);
    
    if (error.response?.data?.error === 'Pinata API keys chưa được cấu hình') {
      console.log('\n   📝 Hướng dẫn cấu hình Pinata:');
      console.log('   1. Truy cập: https://app.pinata.cloud/');
      console.log('   2. Đăng ký tài khoản miễn phí');
      console.log('   3. Vào: Developers > API Keys');
      console.log('   4. Tạo API Key mới');
      console.log('   5. Copy vào file backend/.env');
    }
    return false;
  }
}

async function runTests() {
  console.log('Đang test Backend API...\n');

  const healthOk = await testHealthCheck();
  if (!healthOk) {
    console.log('\n❌ Server không chạy. Dừng tests.');
    return;
  }

  await testHashAPI();
  await testUploadAPI();

  console.log('\n' + '='.repeat(60));
  console.log('✅ Tests hoàn thành!');
  console.log('='.repeat(60) + '\n');
}

// Run tests
runTests().catch(console.error);
