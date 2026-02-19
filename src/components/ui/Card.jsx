import React from 'react'
import { cn } from '../../lib/utils'

export function Card({
  className,
  variant = 'default',
  padding = 'md',
  children,
  ...props
}) {
  const variants = {
    default: 'glass-panel bg-card/40',
    elevated: 'bg-elevated border border-border shadow-lg',
    gradient:
      'bg-gradient-to-br from-elevated to-dark border border-white/10 shadow-glow',
  }
  
  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }
  
  return (
    <div
      className={cn(
        'rounded-2xl overflow-hidden',
        variants[variant],
        paddings[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
export default Card