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
      console.log('🔄 Fetching transactions:', { limit, offset: currentOffset, reset });
      
      const response = await walletApi.getTransactions(limit, currentOffset);
      
      console.log('📦 API Response:', {
        success: response.success,
        dataLength: response.data?.length || 0,
        hasData: !!response.data,
        data: response.data
      });
      
      if (response.success) {
        // Handle both data array and empty response
        const transactionData = response.data || [];
        
        console.log('✅ Transactions fetched:', transactionData.length);
        if (transactionData.length > 0) {
          console.log('📋 Sample transaction:', transactionData[0]);
        } else {
          console.log('ℹ️ No transactions found in database for this user');
        }
        
        if (reset) {
          setTransactions(transactionData);
          setOffset(transactionData.length);
        } else {
          setTransactions(prev => [...prev, ...transactionData]);
          setOffset(prev => prev + transactionData.length);
        }
        
        setHasMore(transactionData.length === limit);
      } else {
        console.warn('⚠️ API returned success:false', response);
        // If API returns success:false, set empty array
        if (reset) {
          setTransactions([]);
          setOffset(0);
        }
        setHasMore(false);
      }
    } catch (err: any) {
      console.error('❌ Error fetching transactions:', err);
      console.error('Error details:', {
        message: err.message,
        isNetworkError: err.isNetworkError,
        response: err.response?.data,
        status: err.response?.status
      });
      
      // If backend is not available, return empty array
      if (err.isNetworkError || !err.response) {
        console.log('⚠️ Backend not available or network error');
        if (reset) {
          setTransactions([]);
          setOffset(0);
        }
        setHasMore(false);
      } else {
        setError(err.message || 'Failed to fetch transactions');
        if (reset) {
          setTransactions([]);
          setOffset(0);
        }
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
      // Reset offset and fetch
      setOffset(0);
      fetchTransactions(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount
  
  return {
    transactions,
    isLoading,
    error,
    hasMore,
    loadMore,
    refresh
  };
};
