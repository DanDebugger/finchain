import React, { useState } from 'react';
import { Wallet, Copy, Check } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface WalletProvider {
  id: string;
  name: string;
  icon?: string;
}

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (provider: string) => void;
}

const providers: WalletProvider[] = [
  { id: 'metamask', name: 'MetaMask' },
  { id: 'walletconnect', name: 'WalletConnect' },
  { id: 'coinbase', name: 'Coinbase Wallet' },
  { id: 'phantom', name: 'Phantom' }
];

export const WalletConnectModal: React.FC<WalletConnectModalProps> = ({
  isOpen,
  onClose,
  onConnect
}) => {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  
  const handleConnect = (providerId: string) => {
    setSelectedProvider(providerId);
    onConnect(providerId);
  };
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Connect Wallet"
      size="md"
    >
      <div className="space-y-4">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Choose a wallet to connect to your account
        </p>
        
        <div className="space-y-2">
          {providers.map((provider) => (
            <button
              key={provider.id}
              onClick={() => handleConnect(provider.id)}
              className="w-full flex items-center justify-between p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-green-500 dark:hover:border-green-500 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">
                  {provider.name}
                </span>
              </div>
              {selectedProvider === provider.id && (
                <Check className="w-5 h-5 text-green-600" />
              )}
            </button>
          ))}
        </div>
        
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            By connecting, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </Modal>
  );
};
