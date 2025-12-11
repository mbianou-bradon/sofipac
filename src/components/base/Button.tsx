
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  href
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-bold transition-all duration-300 cursor-pointer whitespace-nowrap';
  
  const variantClasses = {
    primary: 'bg-amber-900 text-white hover:bg-amber-800 shadow-lg hover:shadow-xl',
    secondary: 'bg-white text-amber-900 hover:bg-gray-50 shadow-lg hover:shadow-xl',
    outline: 'border-2 border-amber-900 text-amber-900 hover:bg-amber-900 hover:text-white'
  };
  
  const sizeClasses = {
    sm: 'px-6 py-3 text-sm rounded-full',
    md: 'px-8 py-4 text-base rounded-full',
    lg: 'px-12 py-5 text-lg rounded-full'
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  
  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
};
