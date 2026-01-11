// Blockchain and Finance Types

export interface Wallet {
  address: string;
  isConnected: boolean;
  balance: number;
  network: string;
}

export interface Transaction {
  id: string;
  hash: string;
  from: string;
  to: string;
  amount: number;
  currency: string;
  type: 'send' | 'receive' | 'swap' | 'stake';
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: number;
  fee?: number;
  blockNumber?: number;
}

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  balance: number;
  value: number;
  price: number;
  change24h: number;
  icon?: string;
}

export interface Balance {
  total: number;
  available: number;
  locked: number;
  assets: Asset[];
}

export interface SmartContract {
  address: string;
  name: string;
  abi: any;
  network: string;
}

export interface TransactionRequest {
  to: string;
  amount: number;
  currency: string;
  gasLimit?: number;
  gasPrice?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
