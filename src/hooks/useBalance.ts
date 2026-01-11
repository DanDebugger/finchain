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
      // If backend is not available, use demo data
      if (err.isNetworkError || !err.response) {
        console.log('Backend not available, using demo balance data');
        setBalance({
          total: 12500.00,
          available: 10000.00,
          locked: 2500.00,
          assets: [
            {
              id: '1',
              symbol: 'ETH',
              name: 'Ethereum',
              balance: 5.5,
              value: 12500.00,
              price: 2272.73,
              change24h: 2.5
            },
            {
              id: '2',
              symbol: 'USDT',
              name: 'Tether',
              balance: 1000.0,
              value: 1000.00,
              price: 1.00,
              change24h: 0.1
            }
          ]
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
