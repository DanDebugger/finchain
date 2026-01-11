import { useState, useEffect, useCallback } from 'react';
import type { Transaction } from '../types/blockchain.types';
import { walletApi } from '../services/api';

export const useTransactions = (limit = 20) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);
  
  const fetchTransactions = useCallback(async (reset = false) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const currentOffset = reset ? 0 : offset;
      const response = await walletApi.getTransactions(limit, currentOffset);
      
      if (response.success && response.data) {
        if (reset) {
          setTransactions(response.data);
        } else {
          setTransactions(prev => [...prev, ...response.data!]);
        }
        
        setHasMore(response.data.length === limit);
        setOffset(currentOffset + response.data.length);
      }
    } catch (err: any) {
      // If backend is not available, use demo data
      if (err.isNetworkError || !err.response) {
        console.log('Backend not available, using demo transaction data');
        const demoTransactions = [
          {
            id: 'tx_1',
            hash: '0x1234567890abcdef1234567890abcdef12345678',
            from: '0x1111111111111111111111111111111111111111',
            to: '0x2222222222222222222222222222222222222222',
            amount: 1.5,
            currency: 'ETH',
            type: 'send' as const,
            status: 'confirmed' as const,
            timestamp: Date.now() - 3600000,
            fee: 0.001,
            blockNumber: 18500000
          },
          {
            id: 'tx_2',
            hash: '0xabcdef1234567890abcdef1234567890abcdef12',
            from: '0x3333333333333333333333333333333333333333',
            to: '0x1111111111111111111111111111111111111111',
            amount: 2.0,
            currency: 'ETH',
            type: 'receive' as const,
            status: 'confirmed' as const,
            timestamp: Date.now() - 7200000,
            fee: 0.001,
            blockNumber: 18499950
          }
        ];
        
        if (reset) {
          setTransactions(demoTransactions);
        } else {
          setTransactions(prev => [...prev, ...demoTransactions]);
        }
        setHasMore(false);
      } else {
        setError(err.message || 'Failed to fetch transactions');
      }
    } finally {
      setIsLoading(false);
    }
  }, [limit, offset]);
  
  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      fetchTransactions(false);
    }
  }, [isLoading, hasMore, fetchTransactions]);
  
  const refresh = useCallback(() => {
    setOffset(0);
    fetchTransactions(true);
  }, [fetchTransactions]);
  
  useEffect(() => {
    // Only fetch if we have a token (user is logged in)
    const token = localStorage.getItem('auth_token');
    if (token) {
      fetchTransactions(true);
    }
  }, []);
  
  return {
    transactions,
    isLoading,
    error,
    hasMore,
    loadMore,
    refresh
  };
};
