import React from 'react';
import { Loader } from '../components/ui/Loader';

export const Loading: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-800 to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto text-center space-y-6 sm:space-y-8">
        <div className="flex justify-center">
          <Loader size="lg" color="text-green-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight px-4">FinChain</h1>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <p className="text-green-300 text-lg sm:text-xl font-medium">Loading...</p>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-75"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
