import React, { useState } from 'react';
import { Plus, Send, RefreshCw } from 'lucide-react';
import { BalanceCard } from '../components/balance/BalanceCard';
import { AssetList } from '../components/balance/AssetList';
import { TransactionList } from '../components/transactions/TransactionList';
import { WalletButton } from '../components/wallet/WalletButton';
import { WalletConnectModal } from '../components/wallet/WalletConnectModal';
import { Button } from '../components/ui/Button';
import { useWallet } from '../hooks/useWallet';
import { useBalance } from '../hooks/useBalance';
import { useTransactions } from '../hooks/useTransactions';

export const Dashboard: React.FC = () => {
  const { wallet, connectWallet, disconnectWallet } = useWallet();
  const { balance, isLoading: balanceLoading, refresh: refreshBalance } = useBalance();
  const { transactions, isLoading: transactionsLoading, refresh: refreshTransactions } = useTransactions();
  const [showWalletModal, setShowWalletModal] = useState(false);
  
  const handleConnectWallet = async (provider: string) => {
    try {
      await connectWallet(provider);
      setShowWalletModal(false);
      refreshBalance();
      refreshTransactions();
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };
  
  const handleDisconnectWallet = async () => {
    await disconnectWallet();
    refreshBalance();
    refreshTransactions();
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">FinChain</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">Blockchain Finance</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  refreshBalance();
                  refreshTransactions();
                }}
                className="hidden sm:flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span className="hidden md:inline">Refresh</span>
              </Button>
              
              <WalletButton
                wallet={wallet}
                onConnect={() => setShowWalletModal(true)}
                onDisconnect={handleDisconnectWallet}
              />
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="space-y-6 sm:space-y-8">
          {/* Welcome Section */}
          <div className="text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome back
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your blockchain assets and transactions
            </p>
          </div>

          {/* Balance Overview */}
          <BalanceCard 
            balance={balance || { total: 0, available: 0, locked: 0, assets: [] }} 
            isLoading={balanceLoading} 
          />
          
          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Button
              variant="primary"
              size="lg"
              className="w-full flex items-center justify-center gap-2 h-12"
              disabled={!wallet?.isConnected}
            >
              <Plus className="w-5 h-5" />
              Add Funds
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="w-full flex items-center justify-center gap-2 h-12"
              disabled={!wallet?.isConnected}
            >
              <Send className="w-5 h-5" />
              Send Transaction
            </Button>
          </div>
          
          {/* Assets and Transactions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Assets */}
            <AssetList 
              assets={balance?.assets || []} 
              isLoading={balanceLoading} 
            />
            
            {/* Transactions */}
            <TransactionList
              transactions={transactions}
              isLoading={transactionsLoading}
            />
          </div>
        </div>
      </main>
      
      {/* Wallet Connect Modal */}
      <WalletConnectModal
        isOpen={showWalletModal}
        onClose={() => setShowWalletModal(false)}
        onConnect={handleConnectWallet}
      />
    </div>
  );
};
