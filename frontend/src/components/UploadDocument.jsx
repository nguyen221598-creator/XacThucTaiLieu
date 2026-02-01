import { useState } from 'react';
import { ethers } from 'ethers';
import axios from 'axios';
import { CONTRACT_ADDRESS, BACKEND_URL } from '../config';
import contractABI from '../utils/contractABI.json';

function UploadDocument({ account }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState('');
  const [txHash, setTxHash] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setStatus('');
      setError('');
      setTxHash('');
    }
  };

  const uploadDocument = async () => {
    if (!file) {
      setError('Vui lòng chọn file');
      return;
    }

    if (!account) {
      setError('Vui lòng kết nối ví trước');
      return;
    }

    try {
      setUploading(true);
      setError('');
      setStatus('Đang xử lý...');

      // ============================================
      // BƯỚC 1: Upload lên Backend (tính hash + upload IPFS)
      // ============================================
      setStatus('📤 Đang upload file lên IPFS...');
      
      const formData = new FormData();
      formData.append('file', file);

      const uploadResponse = await axios.post(`${BACKEND_URL}/api/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Backend trả về { success, data: { fileHash, ipfsHash, ... } }
      const responseData = uploadResponse.data;
      console.log('📦 Backend Response:', responseData);
      
      if (!responseData.success || !responseData.data) {
        throw new Error('Backend response không hợp lệ');
      }
      
      const { fileHash, ipfsHash } = responseData.data;
      
      if (!fileHash || !ipfsHash) {
        throw new Error('Thiếu fileHash hoặc ipfsHash từ backend');
      }
      
      console.log('✅ FileHash:', fileHash);
      console.log('✅ IpfsHash:', ipfsHash);
      
      setStatus(`✅ Upload IPFS thành công! CID: ${ipfsHash.substring(0, 10)}...`);
      
      // ============================================
      // BƯỚC 2: Ghi lên Blockchain
      // ============================================
      setStatus('🔗 Đang kết nối với Smart Contract...');

      if (!window.ethereum) {
        throw new Error('Vui lòng cài đặt Metamask');
      }

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI.abi, signer);

      console.log('📝 Contract Address:', CONTRACT_ADDRESS);
      console.log('📝 Đang gọi contract.addDocument...');

      setStatus('📝 Đang ghi lên Blockchain...');

      const tx = await contract.addDocument(fileHash, ipfsHash, file.name);
      
      console.log('✅ Transaction sent:', tx.hash);
      setStatus(`⏳ Đang chờ transaction confirm... TX: ${tx.hash.substring(0, 10)}...`);
      setTxHash(tx.hash);

      const receipt = await tx.wait();

      console.log('✅ Transaction confirmed:', receipt);
      console.log('📦 Block Number:', receipt.blockNumber);
      console.log('⛽ Gas Used:', receipt.gasUsed.toString());

      setStatus(`🎉 Thành công! Tài liệu đã được lưu lên Blockchain!`);
      
      // Reset form sau 3 giây
      setTimeout(() => {
        setFile(null);
        setStatus('');
        setTxHash('');
        // Reset file input
        document.getElementById('fileInput').value = '';
      }, 5000);

    } catch (err) {
      console.error('Error uploading document:', err);
      let errorMessage = 'Có lỗi xảy ra';
      
      if (err.response) {
        errorMessage = err.response.data.error || errorMessage;
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      if (errorMessage.includes('already exists')) {
        errorMessage = '⚠️ Tài liệu này đã tồn tại trên hệ thống!';
      } else if (errorMessage.includes('user rejected')) {
        errorMessage = 'Bạn đã từ chối transaction';
      }
      
      setError(errorMessage);
      setStatus('');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mx-auto p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 flex items-center gap-3">
        <span className="text-4xl">📤</span> Upload Tài Liệu
      </h2>

      <div className="space-y-6">
        {/* File Input */}
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-500 transition-all">
          <input
            id="fileInput"
            type="file"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
          <label
            htmlFor="fileInput"
            className="cursor-pointer block"
          >
            <svg className="mx-auto h-16 w-16 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="mt-4 text-base text-gray-600">
              {file ? (
                <span className="text-blue-600 font-medium text-lg">📄 {file.name}</span>
              ) : (
                <>
                  <span className="font-semibold text-blue-600 text-lg">Click để chọn file</span>
                  <span className="text-gray-500"> hoặc kéo thả vào đây</span>
                </>
              )}
            </p>
            <p className="mt-2 text-sm text-gray-500">
              PDF, DOCX, TXT, hoặc bất kỳ file nào (tối đa 50MB)
            </p>
          </label>
        </div>

        {/* Upload Button */}
        <button
          onClick={uploadDocument}
          disabled={!file || uploading || !account}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 disabled:cursor-not-allowed text-lg shadow-md hover:shadow-lg"
        >
          {uploading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Đang xử lý...
            </span>
          ) : (
            '🚀 Upload & Lưu lên Blockchain'
          )}
        </button>

        {/* Status Messages */}
        {status && (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">{status}</p>
            {txHash && (
              <a
                href={`https://light-hoodi.beaconcha.in/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:underline mt-2 block"
              >
                🔗 Xem transaction trên Explorer
              </a>
            )}
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {!account && (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              ⚠️ Vui lòng kết nối ví Metamask để upload tài liệu
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default UploadDocument;
