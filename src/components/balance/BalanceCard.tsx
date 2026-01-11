import React from 'react';
import { Wallet } from 'lucide-react';
import type { Balance } from '../../types/blockchain.types';
import { Card } from '../ui/Card';

interface BalanceCardProps {
  balance: Balance;
  isLoading?: boolean;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  balance,
  isLoading = false
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };
  
  if (isLoading) {
    return (
      <Card>
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
        </div>
      </Card>
    );
  }
  
  return (
    <Card variant="elevated" className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900 border-green-200 dark:border-gray-700 overflow-hidden">
      <div className="relative">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-200/20 dark:bg-green-900/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        
        <div className="relative space-y-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                Total Balance
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-1">
                {formatCurrency(balance.total)}
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                All assets combined
              </p>
            </div>
            <div className="p-4 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm rounded-2xl shadow-lg">
              <Wallet className="w-7 h-7 text-green-600 dark:text-green-400" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-green-200/50 dark:border-gray-700">
            <div className="bg-white/60 dark:bg-gray-700/60 backdrop-blur-sm rounded-xl p-4">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
                Available
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(balance.available)}
              </p>
            </div>
            <div className="bg-white/60 dark:bg-gray-700/60 backdrop-blur-sm rounded-xl p-4">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
                Locked
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(balance.locked)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
