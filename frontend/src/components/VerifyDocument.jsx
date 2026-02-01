import { useState } from 'react';
import { ethers } from 'ethers';
import axios from 'axios';
import { CONTRACT_ADDRESS, BACKEND_URL } from '../config';
import contractABI from '../utils/contractABI.json';

function VerifyDocument() {
  const [file, setFile] = useState(null);
  const [verifying, setVerifying] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError('');
    }
  };

  const verifyDocument = async () => {
    if (!file) {
      setError('Vui lòng chọn file để xác thực');
      return;
    }

    try {
      setVerifying(true);
      setError('');
      setResult(null);

      // ============================================
      // BƯỚC 1: Tính hash của file (gọi Backend)
      // ============================================
      const formData = new FormData();
      formData.append('file', file);

      const hashResponse = await axios.post(`${BACKEND_URL}/api/hash`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Backend trả về { success, data: { fileHash } }
      const { fileHash } = hashResponse.data.data;
      
      if (!fileHash) {
        throw new Error('Không thể tính hash của file');
      }

      console.log('🔐 File Hash:', fileHash);

      // ============================================
      // BƯỚC 2: Tra cứu trên Blockchain
      // ============================================
      console.log('🔍 Verifying document on blockchain...');
      
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI.abi, provider);

      console.log('📝 Contract Address:', CONTRACT_ADDRESS);
      console.log('🔎 Calling verifyDocument with hash:', fileHash);

      const verifyResult = await contract.verifyDocument(fileHash);

      console.log('✅ Verify result:', verifyResult);

      // Kiểm tra kết quả
      if (verifyResult.exists || verifyResult[4]) {
        // verifyResult[4] là exists (index 4 trong tuple)
        setResult({
          valid: true,
          fileName: verifyResult.fileName || verifyResult[0],
          ipfsCid: verifyResult.ipfsCid || verifyResult[1],
          uploader: verifyResult.uploader || verifyResult[2],
          uploadTime: verifyResult.uploadTime || verifyResult[3],
          hash: fileHash,
        });
      } else {
        setResult({
          valid: false,
          hash: fileHash,
        });
      }

    } catch (err) {
      console.error('Error verifying document:', err);
      let errorMessage = 'Có lỗi xảy ra khi xác thực';
      
      if (err.response) {
        errorMessage = err.response.data.error || errorMessage;
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setVerifying(false);
    }
  };

  const shortenAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleString('vi-VN');
  };

  const resetForm = () => {
    setFile(null);
    setResult(null);
    setError('');
    document.getElementById('verifyFileInput').value = '';
  };

  return (
    <div className="mx-auto p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-3">
        <span className="text-4xl">🔍</span> Xác Thực Tài Liệu
      </h2>
      
      <p className="text-gray-600 mb-8 text-lg">
        Upload file để kiểm tra tính toàn vẹn và xác thực nguồn gốc trên Blockchain
      </p>

      <div className="space-y-6">
        {/* File Input */}
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-purple-500 transition-all">
          <input
            id="verifyFileInput"
            type="file"
            onChange={handleFileChange}
            disabled={verifying}
            className="hidden"
          />
          <label
            htmlFor="verifyFileInput"
            className="cursor-pointer block"
          >
            <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-4 text-base text-gray-600">
              {file ? (
                <span className="text-purple-600 font-medium text-lg">📄 {file.name}</span>
              ) : (
                <>
                  <span className="font-semibold text-purple-600 text-lg">Click để chọn file</span>
                  <span className="text-gray-500"> cần xác thực</span>
                </>
              )}
            </p>
          </label>
        </div>

        {/* Verify Button */}
        <div className="flex space-x-3">
          <button
            onClick={verifyDocument}
            disabled={!file || verifying}
            className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 disabled:cursor-not-allowed text-lg shadow-md hover:shadow-lg"
          >
            {verifying ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Đang xác thực...
              </span>
            ) : (
              '🔍 Xác Thực Tài Liệu'
            )}
          </button>

          {(result || error) && (
            <button
              onClick={resetForm}
              className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
            >
              🔄 Reset
            </button>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {/* Result - Valid Document */}
        {result && result.valid && (
          <div className="p-6 bg-green-50 border-2 border-green-500 rounded-lg">
            <div className="flex items-center mb-4">
              <svg className="w-12 h-12 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="text-xl font-bold text-green-800">✅ TÀI LIỆU HỢP LỆ</h3>
                <p className="text-sm text-green-700">Tài liệu đã được xác thực trên Blockchain</p>
              </div>
            </div>

            <div className="space-y-3 mt-4">
              <div className="bg-white p-3 rounded">
                <p className="text-xs text-gray-500 mb-1">Tên file gốc:</p>
                <p className="font-medium text-gray-800">📄 {result.fileName}</p>
              </div>

              <div className="bg-white p-3 rounded">
                <p className="text-xs text-gray-500 mb-1">Người đăng:</p>
                <code className="text-sm font-mono text-gray-800">{result.uploader}</code>
              </div>

              <div className="bg-white p-3 rounded">
                <p className="text-xs text-gray-500 mb-1">Ngày đăng:</p>
                <p className="text-sm text-gray-800">📅 {formatDate(result.uploadTime)}</p>
              </div>

              <div className="bg-white p-3 rounded">
                <p className="text-xs text-gray-500 mb-1">Hash (SHA-256):</p>
                <code className="text-xs font-mono text-gray-800 break-all">{result.hash}</code>
              </div>

              <a
                href={`https://gateway.pinata.cloud/ipfs/${result.ipfsCid}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition"
              >
                🔗 Xem file gốc trên IPFS
              </a>
            </div>
          </div>
        )}

        {/* Result - Invalid Document */}
        {result && !result.valid && (
          <div className="p-6 bg-red-50 border-2 border-red-500 rounded-lg">
            <div className="flex items-center mb-4">
              <svg className="w-12 h-12 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="text-xl font-bold text-red-800">❌ TÀI LIỆU KHÔNG HỢP LỆ</h3>
                <p className="text-sm text-red-700">Tài liệu không tồn tại trong hệ thống</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded mt-4">
              <p className="text-sm text-red-700 mb-2">⚠️ Tài liệu này chưa được đăng ký hoặc đã bị thay đổi</p>
              <p className="text-xs text-gray-600">
                Hash của file: <code className="text-xs bg-gray-100 px-1 py-0.5 rounded break-all">{result.hash}</code>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default VerifyDocument;
