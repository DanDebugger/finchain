import { useState, useEffect, useCallback } from 'react';
import type { Balance } from '../types/blockchain.types';
import { walletApi } from '../services/api';

export const useBalance = () => {
  const [balance, setBalance] = useState<Balance | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchBalance = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await walletApi.getBalance();
      
      if (response.success && response.data) {
        setBalance(response.data);
      }
    } catch (err: any) {
      // If backend is not available, return zero balance
      if (err.isNetworkError || !err.response) {
        console.log('Backend not available, using zero balance');
        setBalance({
          total: 0,
          available: 0,
          locked: 0,
          assets: []
        });
      } else {
        setError(err.message || 'Failed to fetch balance');
        setBalance({
          total: 0,
          available: 0,
          locked: 0,
          assets: []
        });
      }
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  useEffect(() => {
    // Only fetch if we have a token (user is logged in)
    const token = localStorage.getItem('auth_token');
    if (token) {
      fetchBalance();
      
      // Refresh balance every 30 seconds
      const interval = setInterval(fetchBalance, 30000);
      
      return () => clearInterval(interval);
    }
  }, [fetchBalance]);
  
  return {
    balance,
    isLoading,
    error,
    refresh: fetchBalance
  };
};
