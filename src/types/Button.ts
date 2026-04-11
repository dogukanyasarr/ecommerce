import React from 'react';

// Buton varyantlarını dışarıda tanımlayarak yönetimi kolaylaştırıyoruz
export type ButtonVariant = 'primary' | 'outline' | 'ghost';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
}