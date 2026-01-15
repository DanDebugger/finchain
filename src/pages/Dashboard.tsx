import React, { useState, useEffect } from 'react';
import { Plus, Send, RefreshCw, Menu, Wallet } from 'lucide-react';
import { BalanceCard } from '../components/balance/BalanceCard';
import { AssetList } from '../components/balance/AssetList';
import { TransactionList } from '../components/transactions/TransactionList';
import { WalletButton } from '../components/wallet/WalletButton';
import { WalletConnectModal } from '../components/wallet/WalletConnectModal';
import { AddFundsModal } from '../components/transactions/AddFundsModal';
import { SendTransactionModal } from '../components/transactions/SendTransactionModal';
import { Sidebar } from '../components/ui/layout/Sidebar';
import { Button } from '../components/ui/Button';
import { useWallet } from '../hooks/useWallet';
import { useBalance } from '../hooks/useBalance';
import { useTransactions } from '../hooks/useTransactions';
import { transactionApi, walletApi } from '../services/api';

export const Dashboard: React.FC = () => {
  const { wallet, connectWallet, disconnectWallet } = useWallet();
  const { balance, isLoading: balanceLoading, refresh: refreshBalance } = useBalance();
  const { transactions, isLoading: transactionsLoading, refresh: refreshTransactions, error: transactionsError } = useTransactions();
  
  // Debug logging for transactions
  useEffect(() => {
    console.log('📊 Dashboard transactions state:', {
      count: transactions.length,
      isLoading: transactionsLoading,
      error: transactionsError,
      transactions: transactions
    });
  }, [transactions, transactionsLoading, transactionsError]);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showAddFundsModal, setShowAddFundsModal] = useState(false);
  const [showSendModal, setShowSendModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [user, setUser] = useState<{ name?: string; email?: string; profileImage?: string } | null>(null);
  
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

  useEffect(() => {
    // Load user data
    const demoUser = localStorage.getItem('demo_user');
    if (demoUser) {
      try {
        const userData = JSON.parse(demoUser);
        setUser({
          name: userData.name,
          email: userData.email,
          profileImage: userData.profileImage
        });
      } catch (e) {
        console.error('Error parsing user data:', e);
      }
    }
  }, []);

  const handleAddFunds = async (amount: number, currency: string) => {
    try {
      const response = await walletApi.addFunds(amount, currency);
      if (response.success) {
        refreshBalance();
      } else {
        throw new Error(response.error || 'Failed to add funds');
      }
    } catch (error: unknown) {
      // If API fails, simulate for demo
      console.log('Add funds API not available, simulating...');
      await new Promise(resolve => setTimeout(resolve, 1000));
      refreshBalance();
      throw error;
    }
  };

  const handleSendTransaction = async (to: string, amount: number, currency: string) => {
    try {
      const response = await transactionApi.send({
        to,
        amount,
        currency
      });
      
      if (response.success) {
        // Refresh balance and transactions after successful send
        await refreshBalance();
        await refreshTransactions();
      } else {
        throw new Error(response.error || 'Failed to send transaction');
      }
    } catch (error: unknown) {
      // Re-throw error so modal can display it
      if (error instanceof Error && (error as Record<string, any>).response?.data?.error) {
        throw new Error((error as Record<string, any>).response.data.error);
      } else if (error instanceof Error) {
        throw error;
      } else {
        throw new Error('Failed to send transaction. Please try again.');
      }
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex">
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        user={user || undefined}
        wallet={wallet}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
        {/* Header */}
        <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-base sm:text-lg">F</span>
                  </div>
                  <div>
                    <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">FinChain</h1>
                  </div>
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
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Manage your blockchain assets and transactions
            </p>
            
            {/* Wallet Address Display */}
            {wallet?.isConnected && (
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm max-w-full">
                <Wallet className="w-4 h-4 text-green-600 dark:text-green-400 shrink-0" />
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xs text-gray-500 dark:text-gray-400 shrink-0 hidden sm:inline">Wallet:</span>
                  <span className="text-xs sm:text-sm font-mono text-gray-900 dark:text-white truncate max-w-[120px] sm:max-w-none">
                    {wallet.address}
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(wallet.address);
                    }}
                    className="text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors shrink-0 p-1"
                    title="Copy address"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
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
              onClick={() => setShowAddFundsModal(true)}
            >
              <Plus className="w-5 h-5" />
              Add Funds
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="w-full flex items-center justify-center gap-2 h-12"
              disabled={!wallet?.isConnected}
              onClick={() => setShowSendModal(true)}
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
              error={transactionsError}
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

        {/* Add Funds Modal */}
        <AddFundsModal
          isOpen={showAddFundsModal}
          onClose={() => setShowAddFundsModal(false)}
          onAddFunds={handleAddFunds}
        />

        {/* Send Transaction Modal */}
        <SendTransactionModal
          isOpen={showSendModal}
          onClose={() => setShowSendModal(false)}
          onSend={handleSendTransaction}
          assets={balance?.assets || []}
        />
      </div>
    </div>
  );
};
