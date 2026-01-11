import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { Asset } from '../../types/blockchain.types';
import { Card } from '../ui/Card';

interface AssetListProps {
  assets: Asset[];
  isLoading?: boolean;
}

export const AssetList: React.FC<AssetListProps> = ({
  assets,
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
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
                </div>
              </div>
              <div className="text-right space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    );
  }
  
  if (assets.length === 0) {
    return (
      <Card>
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400">No assets found</p>
        </div>
      </Card>
    );
  }
  
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          Assets
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Your portfolio
        </p>
      </div>
      
      <div className="divide-y divide-gray-100 dark:divide-gray-700/50">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="p-4 sm:p-5 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200 cursor-pointer group"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {asset.icon ? (
                  <img
                    src={asset.icon}
                    alt={asset.name}
                    className="w-12 h-12 rounded-xl flex-shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center flex-shrink-0 shadow-md group-hover:shadow-lg transition-shadow">
                    <span className="text-white font-bold text-base">
                      {asset.symbol.charAt(0)}
                    </span>
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 dark:text-white text-base mb-1">
                    {asset.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {asset.balance.toFixed(4)} {asset.symbol}
                  </p>
                </div>
              </div>
              
              <div className="text-right flex-shrink-0">
                <p className="font-bold text-gray-900 dark:text-white text-base mb-1">
                  {formatCurrency(asset.value)}
                </p>
                <div className={`flex items-center justify-end gap-1 text-xs font-medium ${
                  asset.change24h >= 0
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {asset.change24h >= 0 ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5" />
                  )}
                  <span>{Math.abs(asset.change24h).toFixed(2)}%</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
