import React from 'react';
import { ArrowUpRight, ArrowDownLeft, ArrowLeftRight, Lock } from 'lucide-react';
import type { Transaction } from '../../types/blockchain.types';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface TransactionListProps {
  transactions: Transaction[];
  isLoading?: boolean;
}

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  isLoading = false
}) => {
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
  
  const getStatusBadge = (status: Transaction['status']) => {
    switch (status) {
      case 'confirmed':
        return <Badge variant="success" size="sm">Confirmed</Badge>;
      case 'pending':
        return <Badge variant="warning" size="sm">Pending</Badge>;
      case 'failed':
        return <Badge variant="error" size="sm">Failed</Badge>;
      default:
        return null;
    }
  };
  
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
      <Card>
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400">Loading transactions...</p>
        </div>
      </Card>
    );
  }
  
  if (transactions.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No transactions found</p>
        </div>
      </Card>
    );
  }
  
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          Recent Transactions
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Latest activity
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
                    {getStatusBadge(transaction.status)}
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {transaction.type === 'send' ? 'To' : 'From'}: {formatAddress(transaction.to)}
                  </p>
                  
                  <p className="text-xs text-gray-400 dark:text-gray-500">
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
