import React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../../lib/utils'

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  children,
  disabled,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-purple/50 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]'
  
  const variants = {
    primary:
      'bg-gradient-primary text-white shadow-lg shadow-accent-purple/20 hover:shadow-accent-purple/40 border border-transparent',
    secondary:
      'bg-transparent border border-border text-primary hover:bg-white/5',
    ghost: 'bg-transparent text-secondary hover:text-primary hover:bg-white/5',
    danger: 'bg-error/10 text-error hover:bg-error/20 border border-error/20',
  }
  
  const sizes = {
    sm: 'h-9 px-3 text-xs',
    md: 'h-11 px-5 text-sm',
    lg: 'h-14 px-8 text-base',
  }
  
  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {!loading && leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
      {!loading && rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  )
}

export default Button