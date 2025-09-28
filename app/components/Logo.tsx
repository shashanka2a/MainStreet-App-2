import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon' | 'text';
  theme?: 'light' | 'dark';
  onClick?: () => void;
}

export function Logo({ className = '', size = 'md', variant = 'full', theme = 'light', onClick }: LogoProps) {
  const sizeClasses = {
    sm: 'h-6',
    md: 'h-8',
    lg: 'h-10',
    xl: 'h-12'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  const colors = {
    light: {
      primaryBar: '#2563EB',
      secondaryBar: '#3B82F6',
      street: '#E5E7EB',
      streetSub: '#D1D5DB',
      dots: '#60A5FA',
      lines: '#93C5FD',
      textMain: 'text-gray-900',
      textStreet: 'text-blue-600'
    },
    dark: {
      primaryBar: '#60A5FA',
      secondaryBar: '#93C5FD',
      street: '#6B7280',
      streetSub: '#9CA3AF',
      dots: '#DBEAFE',
      lines: '#BFDBFE',
      textMain: 'text-white',
      textStreet: 'text-blue-300'
    }
  };

  const currentColors = colors[theme];

  const LogoIcon = () => (
    <div className="flex items-center">
      <svg
        viewBox="0 0 36 40"
        className={`${sizeClasses[size]} w-auto mr-2`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Simplified 3-bar design forming an "M" shape */}
        <rect x="4" y="12" width="6" height="24" rx="1" fill={currentColors.primaryBar} />
        <rect x="15" y="8" width="6" height="28" rx="1" fill={currentColors.secondaryBar} />
        <rect x="26" y="12" width="6" height="24" rx="1" fill={currentColors.primaryBar} />
        
        {/* Connection lines representing the "street" and network */}
        <rect x="0" y="32" width="36" height="2" rx="1" fill={currentColors.street} />
        <rect x="6" y="34" width="24" height="1" rx="0.5" fill={currentColors.streetSub} />
        
        {/* Small connecting dots for tech/network feel */}
        <circle cx="10" cy="20" r="1.5" fill={currentColors.dots} />
        <circle cx="18" cy="16" r="1.5" fill={currentColors.dots} />
        <circle cx="28" cy="20" r="1.5" fill={currentColors.dots} />
        
        {/* Subtle connecting lines */}
        <line x1="10" y1="20" x2="18" y2="16" stroke={currentColors.lines} strokeWidth="0.5" opacity="0.6" />
        <line x1="18" y1="16" x2="28" y2="20" stroke={currentColors.lines} strokeWidth="0.5" opacity="0.6" />
      </svg>
      
      {variant !== 'icon' && (
        <div className="flex items-baseline">
          <span className={`font-bold ${currentColors.textMain} ${textSizeClasses[size]} tracking-tight`}>
            Main
          </span>
          <span className={`font-bold ${currentColors.textStreet} ${textSizeClasses[size]} tracking-tight`}>
            Street
          </span>
        </div>
      )}
    </div>
  );

  const TextOnly = () => (
    <div className="flex items-baseline">
      <span className={`font-bold ${currentColors.textMain} ${textSizeClasses[size]} tracking-tight`}>
        Main
      </span>
      <span className={`font-bold ${currentColors.textStreet} ${textSizeClasses[size]} tracking-tight`}>
        Street
      </span>
    </div>
  );

  return (
    <div className={`flex items-center ${className}`} onClick={onClick}>
      {variant === 'full' && <LogoIcon />}
      {variant === 'icon' && (
        <svg
          viewBox="0 0 36 40"
          className={`${sizeClasses[size]} w-auto`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="4" y="12" width="6" height="24" rx="1" fill={currentColors.primaryBar} />
          <rect x="15" y="8" width="6" height="28" rx="1" fill={currentColors.secondaryBar} />
          <rect x="26" y="12" width="6" height="24" rx="1" fill={currentColors.primaryBar} />
          <rect x="0" y="32" width="36" height="2" rx="1" fill={currentColors.street} />
          <rect x="6" y="34" width="24" height="1" rx="0.5" fill={currentColors.streetSub} />
          <circle cx="10" cy="20" r="1.5" fill={currentColors.dots} />
          <circle cx="18" cy="16" r="1.5" fill={currentColors.dots} />
          <circle cx="28" cy="20" r="1.5" fill={currentColors.dots} />
          <line x1="10" y1="20" x2="18" y2="16" stroke={currentColors.lines} strokeWidth="0.5" opacity="0.6" />
          <line x1="18" y1="16" x2="28" y2="20" stroke={currentColors.lines} strokeWidth="0.5" opacity="0.6" />
        </svg>
      )}
      {variant === 'text' && <TextOnly />}
    </div>
  );
}

export default Logo;