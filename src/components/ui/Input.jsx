import React, { useId } from 'react'
import { cn } from '../../lib/utils'

export function Input({
  className,
  label,
  error,
  leftIcon,
  rightIcon,
  id,
  ...props
}) {
  const inputId = id || useId()
  
  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-secondary ml-1"
        >
          {label}
        </label>
      )}
      <div className="relative group">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-accent-purple transition-colors">
            {leftIcon}
          </div>
        )}
        <input
          id={inputId}
          className={cn(
            'flex h-12 w-full rounded-xl border border-border bg-elevated/50 px-4 py-2 text-sm text-primary placeholder:text-muted focus:border-accent-purple focus:outline-none focus:ring-1 focus:ring-accent-purple transition-all duration-200',
            leftIcon && 'pl-10',
            rightIcon && 'pr-10',
            error && 'border-error focus:border-error focus:ring-error',
            className,
          )}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">
            {rightIcon}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-error ml-1">{error}</p>}
    </div>
  )
}

export default Input