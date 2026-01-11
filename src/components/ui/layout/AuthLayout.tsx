import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-800 to-teal-900 flex items-center justify-center p-4 py-8 sm:py-4">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 space-y-6 border border-white/20 dark:border-gray-700/50">
          {/* Logo/Brand Section */}
          <div className="text-center mb-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 mb-3 shadow-lg">
              <span className="text-white font-bold text-2xl">F</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">FinChain</h1>
            <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
          </div>
          
          {/* Title Section */}
          {title && (
            <div className="text-center space-y-2 pb-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                {title}
              </h2>
              {subtitle && (
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                  {subtitle}
                </p>
              )}
            </div>
          )}
          
          {/* Form Content */}
          <div className="pt-2">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
