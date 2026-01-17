import React from 'react';
import { ArrowUpRight, ArrowDownLeft, ArrowLeftRight, Lock } from 'lucide-react';
import type { Transaction } from '../../types/blockchain.types';
import { Card } from '../ui/Card';

interface TransactionListProps {
  transactions: Transaction[];
  isLoading?: boolean;
  error?: string | null;
}

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  isLoading = false,
  error = null
}) => {
  // Debug logging
  React.useEffect(() => {
    console.log('📋 TransactionList rendered:', {
      transactionsCount: transactions.length,
      isLoading,
      transactions: transactions
    });
  }, [transactions, isLoading]);

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'send':
        return <ArrowUpRight className="w-4 h-4 text-red-500" />;
      case 'receive':
        return <ArrowDownLeft className="w-4 h-4 text-green-500" />;
      case 'swap':
        return <ArrowLeftRight className="w-4 h-4 text-blue-500" />;
      case 'stake':
        return <Lock className="w-4 h-4 text-purple-500" />;
      default:
        return null;
    }
  };
  
  // Status removed - all transactions are confirmed directly
  
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };
  
  if (isLoading) {
    return (
      <Card padding="none" className="overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Transaction Details
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Public transaction ledger
          </p>
        </div>
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400">Loading transactions...</p>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card padding="none" className="overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Transaction Details
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Public transaction ledger - visible to all users
          </p>
        </div>
        <div className="text-center py-8">
          <p className="text-red-500 dark:text-red-400 mb-2">Error loading transactions</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{error}</p>
        </div>
      </Card>
    );
  }
  
  if (transactions.length === 0 && !isLoading) {
    return (
      <Card padding="none" className="overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Transaction Details
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Public transaction ledger - visible to all users
          </p>
        </div>
        <div className="text-center py-12">
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <p className="text-gray-900 dark:text-white font-medium mb-1">No transactions yet</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                Blockchain transaction history will appear here
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                All blockchain transactions are publicly visible
              </p>
            </div>
          </div>
        </div>
      </Card>
    );
  }
  
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          Transaction Details
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Public transaction ledger
        </p>
      </div>
      
      <div className="divide-y divide-gray-100 dark:divide-gray-700/50">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="p-4 sm:p-5 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200 cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="mt-0.5 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 group-hover:bg-gray-200 dark:group-hover:bg-gray-600 transition-colors">
                  {getTransactionIcon(transaction.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-semibold text-gray-900 dark:text-white capitalize text-sm">
                      {transaction.type}
                    </p>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      <span className="font-medium">From:</span> <span className="font-mono">{formatAddress(transaction.from || '')}</span>
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      <span className="font-medium">To:</span> <span className="font-mono">{formatAddress(transaction.to || '')}</span>
                    </p>
                    {transaction.hash && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-mono truncate">
                        <span className="font-medium">Hash:</span> {formatAddress(transaction.hash)}
                      </p>
                    )}
                  </div>
                  
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                    {formatDate(transaction.timestamp)}
                  </p>
                </div>
              </div>
              
              <div className="text-right flex-shrink-0">
                <p className={`font-bold text-base ${
                  transaction.type === 'receive' 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-gray-900 dark:text-white'
                }`}>
                  {transaction.type === 'receive' ? '+' : '-'}
                  {transaction.amount.toFixed(4)} {transaction.currency}
                </p>
                {transaction.fee && (
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                    Fee: {transaction.fee.toFixed(4)}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
