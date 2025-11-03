import React from 'react';
import { ExternalLink, Copy, Calendar } from 'lucide-react';

const TokenGallery = ({ tokens }) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (tokens.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Calendar className="w-8 h-8 text-blue-400" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">No Tokens Yet</h3>
        <p className="text-blue-200">Start minting your first token to see it here!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white mb-4">Your Minted Tokens</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tokens.map((token, index) => (
          <div key={index} className="glass-card rounded-xl p-6 hover:glow-effect transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-lg font-semibold text-white">{token.name}</h4>
                <p className="text-blue-300 font-mono">{token.symbol}</p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => copyToClipboard(token.address)}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  title="Copy address"
                >
                  <Copy className="w-4 h-4 text-blue-300" />
                </button>
                <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
                  <ExternalLink className="w-4 h-4 text-blue-300" />
                </button>
              </div>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-blue-200">Supply:</span>
                <span className="text-white font-medium">{Number(token.totalSupply).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Decimals:</span>
                <span className="text-white font-medium">{token.decimals}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Address:</span>
                <span className="text-white font-mono text-xs">{formatAddress(token.address)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Created:</span>
                <span className="text-white">{formatDate(token.timestamp)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TokenGallery;