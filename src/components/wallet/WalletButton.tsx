import React, { useState } from 'react';
import { Wallet, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import type { Wallet as WalletType } from '../../types/blockchain.types';

interface WalletButtonProps {
  wallet: WalletType | null;
  onConnect: () => void;
  onDisconnect: () => void;
}

export const WalletButton: React.FC<WalletButtonProps> = ({
  wallet,
  onConnect,
  onDisconnect
}) => {
  const [showModal, setShowModal] = useState(false);
  
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };
  
  if (wallet?.isConnected) {
    return (
      <>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors min-w-0"
        >
          <Wallet className="w-4 h-4 shrink-0" />
          <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate">
            {formatAddress(wallet.address)}
          </span>
        </button>
        
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Wallet Details"
        >
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Address
              </label>
              <p className="mt-1 text-sm font-mono text-gray-900 dark:text-white break-all">
                {wallet.address}
              </p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Network
              </label>
              <p className="mt-1 text-sm text-gray-900 dark:text-white">
                {wallet.network}
              </p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Balance
              </label>
              <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
                {wallet.balance.toFixed(4)} ETH
              </p>
            </div>
            
            <Button
              variant="outline"
              onClick={() => {
                onDisconnect();
                setShowModal(false);
              }}
              className="w-full flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Disconnect Wallet
            </Button>
          </div>
        </Modal>
      </>
    );
  }
  
  return (
    <Button
      variant="primary"
      onClick={onConnect}
      className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm px-3 sm:px-4"
    >
      <Wallet className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      <span className="hidden sm:inline">Connect Wallet</span>
      <span className="sm:hidden">Connect</span>
    </Button>
  );
};
