import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'coral';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'secondary',
  size = 'md',
  icon,
  className = '',
  disabled,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center font-medium rounded-lg transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e54d1e]/40';

  const sizes = {
    sm: 'h-8 px-3 text-[13px] gap-1.5',
    md: 'h-9 px-4 text-sm gap-2',
    lg: 'h-11 px-5 text-sm gap-2',
  }[size];

  const variants = {
    primary: 'bg-[#171717] hover:bg-[#2a2a2c] text-white',
    secondary: 'bg-white hover:bg-[#f4f4f5] text-[#171717] border border-[#171717]/[0.1] shadow-[0_1px_2px_rgba(0,0,0,0.04)]',
    outline: 'bg-transparent hover:bg-[#f4f4f5] text-[#525252] border border-[#171717]/[0.12]',
    ghost: 'bg-transparent hover:bg-[#f4f4f5] text-[#525252] hover:text-[#171717]',
    coral: 'bg-[#c73a0f] hover:bg-[#b0320b] text-white',
  }[variant];

  return (
    <button
      className={`${base} ${sizes} ${variants} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
