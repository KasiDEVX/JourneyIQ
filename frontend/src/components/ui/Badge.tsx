import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'coral' | 'emerald' | 'amber' | 'neutral' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}) => {
  const baseClasses = 'inline-flex items-center font-medium rounded-md transition-colors duration-150';

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-xs',
  }[size];

  const variantClasses = {
    default: 'bg-[#f4f4f5] text-[#525252] border border-[#171717]/[0.08]',
    coral: 'bg-[#fff5f2] text-[#c73a0f] border border-[#e54d1e]/20',
    emerald: 'bg-[#16a34a]/10 text-[#15803d] border border-[#16a34a]/20',
    amber: 'bg-[#d97706]/10 text-[#b45309] border border-[#d97706]/20',
    neutral: 'bg-[#f4f4f5] text-[#525252] border border-[#171717]/[0.08]',
    dark: 'bg-[#19191b] text-[#ededed] border border-[#ededed]/10',
  }[variant];

  return (
    <span className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}>
      {children}
    </span>
  );
};
