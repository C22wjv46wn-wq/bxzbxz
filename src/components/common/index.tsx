import React from 'react';
import { Bell, Menu, User, Headphones } from 'lucide-react';
import { useAppStore } from '../../store';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  showVoice?: boolean;
  onVoice?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  onBack,
  showVoice = false,
  onVoice
}) => {
  const { unreadCount } = useAppStore();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center justify-between h-14 px-4 max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          {showBack ? (
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4A7C59] to-[#3d6649] flex items-center justify-center">
              <span className="text-white font-bold text-sm">牧</span>
            </div>
          )}
          <h1 className="text-lg font-medium text-gray-800">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          {showVoice && (
            <button
              onClick={onVoice}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#5B9BD5] text-white hover:bg-[#4a8ac4] active:bg-[#3d7ab3] transition-colors shadow-md"
              title="语音客服"
            >
              <Headphones className="w-5 h-5" />
            </button>
          )}
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors relative">
            <Bell className="w-5 h-5 text-gray-600" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: '首页', icon: '🏠' },
    { id: 'offers', label: '报价', icon: '💰' },
    { id: 'transaction', label: '交易', icon: '📋' },
    { id: 'my', label: '我的', icon: '👤' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="max-w-lg mx-auto flex justify-around">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 flex flex-col items-center py-2 transition-colors ${
              activeTab === tab.id
                ? 'text-[#4A7C59]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-2xl mb-0.5">{tab.icon}</span>
            <span className="text-xs font-medium">{tab.label}</span>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 w-8 h-0.5 bg-[#4A7C59] rounded-full" />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

export const BigButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  disabled?: boolean;
  className?: string;
}> = ({ children, onClick, variant = 'primary', disabled = false, className = '' }) => {
  const baseStyles = 'w-full py-4 px-6 rounded-2xl font-semibold text-lg transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg';
  
  const variantStyles = {
    primary: 'bg-gradient-to-b from-[#4A7C59] to-[#3d6649] text-white hover:shadow-xl',
    secondary: 'bg-white text-[#4A7C59] border-2 border-[#4A7C59] hover:bg-green-50',
    success: 'bg-gradient-to-b from-[#52c41a] to-[#3da015] text-white hover:shadow-xl',
    danger: 'bg-gradient-to-b from-[#ff4d4f] to-[#d93636] text-white hover:shadow-xl',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ${
        onClick ? 'cursor-pointer hover:shadow-md transition-shadow active:bg-gray-50' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const Badge: React.FC<{
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'default';
  className?: string;
}> = ({ children, variant = 'default', className = '' }) => {
  const variantStyles = {
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
    default: 'bg-gray-100 text-gray-700',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
};

export const EmptyState: React.FC<{
  icon: string;
  title: string;
  description?: string;
}> = ({ icon, title, description }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <span className="text-6xl mb-4">{icon}</span>
      <h3 className="text-lg font-medium text-gray-700 mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-gray-500 text-center">{description}</p>
      )}
    </div>
  );
};

export const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex items-center justify-center">
      <div className={`${sizes[size]} border-4 border-gray-200 border-t-[#4A7C59] rounded-full animate-spin`} />
    </div>
  );
};
