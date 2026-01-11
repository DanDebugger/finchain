import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'default',
  padding = 'md'
}) => {
  const baseStyles = 'rounded-xl bg-white dark:bg-gray-800 transition-all duration-200';
  
  const variants = {
    default: 'border border-gray-200 dark:border-gray-700',
    elevated: 'shadow-lg border border-gray-100 dark:border-gray-800',
    outlined: 'border-2 border-gray-300 dark:border-gray-600'
  };
  
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };
  
  const combinedClassName = `${baseStyles} ${variants[variant]} ${paddings[padding]} ${className}`;
  
  return (
    <div className={combinedClassName}>
      {children}
    </div>
  );
};
