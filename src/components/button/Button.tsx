import React from 'react';
import type { ButtonProps } from '../../types/Button';

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: ButtonProps) => {
  
  const variants = {
    primary: "bg-black text-white hover:bg-black/90",
    outline: "bg-transparent border border-black/10 text-black hover:bg-black/5",
    ghost: "bg-[#F0EEED] text-black hover:bg-black/10"
  };

  const baseStyles = "px-6 py-4 rounded-full font-medium transition-all active:scale-[0.95] disabled:opacity-50 disabled:cursor-not-allowed text-base flex items-center justify-center gap-2";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;