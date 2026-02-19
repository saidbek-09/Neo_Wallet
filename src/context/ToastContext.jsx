import React, { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react'
import { cn } from '../lib/utils.js'

const ToastContext = createContext()

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    return {
      success: () => {},
      error: () => {},
      warning: () => {},
      info: () => {},
    }
  }
  return context
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = Date.now() + Math.random()
    const toast = { id, message, type, duration }
    
    setToasts(prev => [...prev, toast])

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, duration)
    }

    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  const toast = {
    success: (message, duration) => addToast(message, 'success', duration),
    error: (message, duration) => addToast(message, 'error', duration),
    warning: (message, duration) => addToast(message, 'warning', duration),
    info: (message, duration) => addToast(message, 'info', duration),
  }

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  )
}

function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="fixed top-4 right-4 z-[9999] space-y-3 max-w-md w-full pointer-events-none">
      {toasts.map((toast, index) => (
        <Toast
          key={toast.id}
          toast={toast}
          onClose={() => removeToast(toast.id)}
          index={index}
        />
      ))}
    </div>
  )
}

function Toast({ toast, onClose, index }) {
  const icons = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertCircle,
    info: Info,
  }

  const colors = {
    success: {
      bg: 'bg-success/10',
      border: 'border-success/20',
      icon: 'text-success',
      gradient: 'from-green-500 to-emerald-500',
    },
    error: {
      bg: 'bg-error/10',
      border: 'border-error/20',
      icon: 'text-error',
      gradient: 'from-red-500 to-pink-500',
    },
    warning: {
      bg: 'bg-warning/10',
      border: 'border-warning/20',
      icon: 'text-warning',
      gradient: 'from-orange-500 to-yellow-500',
    },
    info: {
      bg: 'bg-accent-blue/10',
      border: 'border-accent-blue/20',
      icon: 'text-accent-blue',
      gradient: 'from-blue-500 to-cyan-500',
    },
  }

  const Icon = icons[toast.type]
  const color = colors[toast.type]

  return (
    <div
      className={cn(
        "pointer-events-auto flex items-start gap-3 p-4 rounded-xl border backdrop-blur-xl shadow-lg animate-slide-in-right",
        "bg-card/95",
        color.bg,
        color.border
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Icon with gradient */}
      <div className={cn(
        "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br",
        color.gradient
      )}>
        <Icon size={20} className="text-white" />
      </div>

      {/* Message */}
      <div className="flex-1 pt-1">
        <p className="text-sm font-medium text-white">
          {toast.message}
        </p>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="flex-shrink-0 p-1 hover:bg-white/10 rounded-lg transition-colors"
      >
        <X size={16} className="text-secondary" />
      </button>
    </div>
  )
}