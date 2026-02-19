import React from 'react'
import { cn } from '../../lib/utils.js'

export default function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  className,
  ...props
}) {
  const variants = {
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    error: 'bg-error/10 text-error border-error/20',
    danger: 'bg-error/10 text-error border-error/20',
    info: 'bg-accent-blue/10 text-accent-blue border-accent-blue/20',
    neutral: 'bg-white/5 text-secondary border-white/10',
  }
  
  const sizes = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  }

  // Filter out invalid HTML attributes
  const { n, ...validProps } = props
  
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium border',
        variants[variant],
        sizes[size],
        className,
      )}
      {...validProps}
    >
      {children}
    </span>
  )
}