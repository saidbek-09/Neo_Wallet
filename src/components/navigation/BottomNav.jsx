import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Activity, Bell, User } from 'lucide-react'
import { cn } from '../../lib/utils.js'

export default function BottomNav() {
  const location = useLocation()

  const navItems = [
    { 
      icon: Home, 
      label: 'Home', 
      path: '/dashboard',
      gradient: 'from-blue-500 to-cyan-500',
    },
    { 
      icon: Activity, 
      label: 'Activity', 
      path: '/transactions',
      gradient: 'from-purple-500 to-pink-500',
    },
    { 
      icon: Bell, 
      label: 'Notifications', 
      path: '/notifications',
      gradient: 'from-orange-500 to-yellow-500',
      badge: 3, // Notification count
    },
    { 
      icon: User, 
      label: 'Profile', 
      path: '/profile',
      gradient: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-elevated/90 backdrop-blur-xl border-t border-white/10 safe-bottom">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon

            return (
              <Link
                key={item.path}
                to={item.path}
                className="relative flex flex-col items-center gap-1 group"
              >
                {/* Active indicator background */}
                {isActive && (
                  <div className={cn(
                    "absolute -inset-3 rounded-2xl blur-xl opacity-20 bg-gradient-to-r transition-opacity",
                    item.gradient
                  )}></div>
                )}

                {/* Icon container */}
                <div className="relative">
                  <div className={cn(
                    "p-2.5 rounded-2xl transition-all duration-300",
                    isActive 
                      ? `bg-gradient-to-r ${item.gradient} shadow-lg scale-110` 
                      : "bg-transparent group-hover:bg-white/5 group-hover:scale-105"
                  )}>
                    <Icon 
                      size={22} 
                      className={cn(
                        "transition-colors",
                        isActive ? "text-white" : "text-secondary group-hover:text-white"
                      )}
                    />
                  </div>

                  {/* Notification badge */}
                  {item.badge && item.badge > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full flex items-center justify-center border-2 border-elevated">
                      <span className="text-[10px] font-bold text-white">
                        {item.badge > 9 ? '9+' : item.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Label */}
                <span className={cn(
                  "text-xs font-medium transition-all duration-300",
                  isActive 
                    ? "text-white scale-105" 
                    : "text-secondary group-hover:text-white"
                )}>
                  {item.label}
                </span>

                {/* Active dot indicator */}
                {isActive && (
                  <div className={cn(
                    "absolute -bottom-1 w-1 h-1 rounded-full bg-gradient-to-r animate-pulse",
                    item.gradient
                  )}></div>
                )}
              </Link>
            )
          })}
        </div>
      </div>

      <style>{`
        @supports (padding: max(0px)) {
          .safe-bottom {
            padding-bottom: max(0.75rem, env(safe-area-inset-bottom));
          }
        }
      `}</style>
    </nav>
  )
}