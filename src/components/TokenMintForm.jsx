import React, { useState } from 'react';
import { Coins, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const TokenMintForm = ({ onMintSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    totalSupply: '',
    decimals: '18'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const { createSession } = usePaymentContext();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Token name is required';
    if (!formData.symbol.trim()) return 'Token symbol is required';
    if (!formData.totalSupply || parseFloat(formData.totalSupply) <= 0) return 'Valid total supply is required';
    if (formData.symbol.length > 10) return 'Symbol must be 10 characters or less';
    return null;
  };

  const handleMint = async (e) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Process payment first
      await createSession('$0.01'); // Minting fee
      
      // Simulate token minting process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSuccess(true);
      onMintSuccess({
        ...formData,
        address: `0x${Math.random().toString(16).substr(2, 40)}`,
        timestamp: new Date().toISOString()
      });
      
      // Reset form after success
      setTimeout(() => {
        setFormData({ name: '', symbol: '', totalSupply: '', decimals: '18' });
        setSuccess(false);
      }, 3000);
      
    } catch (err) {
      setError(err.message || 'Failed to mint token. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 glow-effect">
      <div className="flex items-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-12 h-12 bg-cyber-gradient rounded-xl">
          <Coins className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Mint Your Token</h2>
          <p className="text-blue-200">Create your own ERC20 token in seconds</p>
        </div>
      </div>

      {error && (
        <div className="flex items-center space-x-2 bg-red-500/20 border border-red-500/30 rounded-lg p-3 mb-4">
          <AlertCircle className="w-5 h-5 text-red-400" />
          <span className="text-red-200 text-sm">{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center space-x-2 bg-green-500/20 border border-green-500/30 rounded-lg p-3 mb-4">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <span className="text-green-200 text-sm">Token minted successfully! 🎉</span>
        </div>
      )}

      <form onSubmit={handleMint} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">
              Token Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g., My Awesome Token"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">
              Symbol
            </label>
            <input
              type="text"
              name="symbol"
              value={formData.symbol}
              onChange={handleInputChange}
              placeholder="e.g., MAT"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">
              Total Supply
            </label>
            <input
              type="number"
              name="totalSupply"
              value={formData.totalSupply}
              onChange={handleInputChange}
              placeholder="e.g., 1000000"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">
              Decimals
            </label>
            <select
              name="decimals"
              value={formData.decimals}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            >
              <option value="18">18 (Standard)</option>
              <option value="8">8</option>
              <option value="6">6</option>
              <option value="0">0</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-cyber-gradient hover:shadow-lg hover:shadow-blue-500/25 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Minting Token...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Mint Token (0.01 ETH)</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default TokenMintForm;