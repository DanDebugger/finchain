import { useState, useEffect, useCallback } from 'react';
import type { Wallet } from '../types/blockchain.types';
import { walletApi } from '../services/api';

export const useWallet = () => {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchBalance = useCallback(async () => {
    if (!wallet?.isConnected) return;
    
    try {
      const response = await walletApi.getBalance();
      if (response.success && response.data) {
        setWallet(prev => prev ? {
          ...prev,
          balance: response.data!.total
        } : null);
      }
    } catch (err: any) {
      console.error('Failed to fetch balance:', err);
    }
  }, [wallet?.isConnected]);
  
  const connectWallet = useCallback(async (provider: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real app, this would interact with wallet providers like MetaMask
      // For now, we'll simulate the connection
      const response = await walletApi.connect(provider);
      
      if (response.success && response.data) {
        const newWallet: Wallet = {
          address: response.data.address,
          isConnected: true,
          balance: 0, // Will be fetched separately
          network: 'mainnet'
        };
        
        setWallet(newWallet);
        localStorage.setItem('wallet_address', newWallet.address);
        
        // Fetch balance after a short delay to ensure wallet is set
        setTimeout(() => {
          fetchBalance();
        }, 100);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to connect wallet');
      console.error('Wallet connection error:', err);
      // Don't throw - let the UI handle the error gracefully
    } finally {
      setIsLoading(false);
    }
  }, [fetchBalance]);
  
  const disconnectWallet = useCallback(async () => {
    try {
      await walletApi.disconnect();
      setWallet(null);
      localStorage.removeItem('wallet_address');
    } catch (err: any) {
      setError(err.message || 'Failed to disconnect wallet');
      console.error('Wallet disconnection error:', err);
    }
  }, []);
  
  useEffect(() => {
    // Check for existing wallet connection
    const savedAddress = localStorage.getItem('wallet_address');
    if (savedAddress) {
      setWallet({
        address: savedAddress,
        isConnected: true,
        balance: 0,
        network: 'mainnet'
      });
      fetchBalance();
    }
  }, [fetchBalance]);
  
  return {
    wallet,
    isLoading,
    error,
    connectWallet,
    disconnectWallet,
    fetchBalance
  };
};
