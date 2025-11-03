import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TokenMintForm from './components/TokenMintForm';
import TokenGallery from './components/TokenGallery';
import GameStats from './components/GameStats';

function App() {
  const [mintedTokens, setMintedTokens] = useState([]);

  // Load tokens from localStorage on mount
  useEffect(() => {
    const savedTokens = localStorage.getItem('tokenforge-tokens');
    if (savedTokens) {
      setMintedTokens(JSON.parse(savedTokens));
    }
  }, []);

  // Save tokens to localStorage whenever tokens change
  useEffect(() => {
    localStorage.setItem('tokenforge-tokens', JSON.stringify(mintedTokens));
  }, [mintedTokens]);

  const handleMintSuccess = (newToken) => {
    setMintedTokens(prev => [newToken, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Section */}
            <div className="text-center mb-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
                Forge Your
                <span className="bg-cyber-gradient bg-clip-text text-transparent"> Digital Assets</span>
              </h1>
              <p className="text-xl text-blue-200 max-w-2xl mx-auto">
                Create, mint, and manage your own ERC20 tokens with our gamified platform. 
                Level up as you build your token empire!
              </p>
            </div>

            {/* Token Mint Form */}
            <TokenMintForm onMintSuccess={handleMintSuccess} />
            
            {/* Token Gallery */}
            <TokenGallery tokens={mintedTokens} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <GameStats tokensCount={mintedTokens.length} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-md border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-blue-200">
              Built for Base Wallet MiniApps & Farcaster Frames
            </p>
            <p className="text-sm text-blue-300 mt-2">
              Powered by Web3 • Secured by Blockchain
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;