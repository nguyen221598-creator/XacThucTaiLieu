import { useState } from 'react';
import WalletConnect from './components/WalletConnect';
import UploadDocument from './components/UploadDocument';
import MyDocuments from './components/MyDocuments';
import VerifyDocument from './components/VerifyDocument';

function App() {
  const [account, setAccount] = useState(null);
  const [activeTab, setActiveTab] = useState('upload');

  const handleConnect = (connectedAccount) => {
    setAccount(connectedAccount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 max-w-6xl">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-3">
              <div className="text-4xl">🔐</div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Document Authentication System
                </h1>
                <p className="text-sm text-gray-600">
                  Xác thực tài liệu trên Blockchain & IPFS
                </p>
              </div>
            </div>
            <WalletConnect onConnect={handleConnect} />
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-8 max-w-6xl">
        <div className="bg-white rounded-lg shadow-sm p-2 flex space-x-2">
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-3 px-4 rounded-md font-medium transition ${
              activeTab === 'upload'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📤 Upload
          </button>
          <button
            onClick={() => setActiveTab('myDocs')}
            className={`flex-1 py-3 px-4 rounded-md font-medium transition ${
              activeTab === 'myDocs'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📁 Tài liệu của tôi
          </button>
          <button
            onClick={() => setActiveTab('verify')}
            className={`flex-1 py-3 px-4 rounded-md font-medium transition ${
              activeTab === 'verify'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🔍 Xác thực
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-6xl">
        {activeTab === 'upload' && <UploadDocument account={account} />}
        {activeTab === 'myDocs' && <MyDocuments account={account} />}
        {activeTab === 'verify' && <VerifyDocument />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 max-w-6xl">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">
              🔗 Contract: <code className="bg-gray-100 px-2 py-1 rounded text-xs">0x9eD3...Bd21</code>
            </p>
            <p>
              🌐 Network: <span className="font-medium">Ethereum Hoodi Testnet</span>
            </p>
            <p className="mt-4 text-xs text-gray-500">
              © 2026 Document Authentication System. Built with React, Ethereum & IPFS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
