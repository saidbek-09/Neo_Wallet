import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Bell,
  BellOff,
  Check,
  CheckCheck,
  Trash2,
  Filter,
  Search,
  MoreVertical,
  X,
  Archive,
  Eye,
  EyeOff,
  Settings,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Shield,
  AlertCircle,
  Info,
  DollarSign,
  User,
  Mail,
  Sparkles,
  Clock,
  Calendar,
  Gift,
  Zap,
  Star,
  CheckCircle,
} from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import BottomNav from '../components/navigation/BottomNav.jsx'
import { cn } from '../lib/utils.js'

export default function NotificationsPage() {
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [selectedNotifications, setSelectedNotifications] = useState([])
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'transaction',
      icon: TrendingDown,
      title: 'Payment Sent',
      message: 'You sent $250.00 to Alice Smith',
      time: '2 minutes ago',
      date: '2024-02-13',
      read: false,
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
      textColor: 'text-red-500',
    },
    {
      id: 2,
      type: 'income',
      icon: TrendingUp,
      title: 'Payment Received',
      message: 'You received $1,250.00 from Acme Corp',
      time: '1 hour ago',
      date: '2024-02-13',
      read: false,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-500',
    },
    {
      id: 3,
      type: 'card',
      icon: CreditCard,
      title: 'New Card Added',
      message: 'Virtual card **** 1234 has been created',
      time: '3 hours ago',
      date: '2024-02-13',
      read: true,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-500',
    },
    {
      id: 4,
      type: 'security',
      icon: Shield,
      title: 'Security Alert',
      message: 'New login from Chrome on Windows',
      time: '5 hours ago',
      date: '2024-02-13',
      read: true,
      color: 'from-orange-500 to-yellow-500',
      bgColor: 'bg-orange-500/10',
      textColor: 'text-orange-500',
    },
    {
      id: 5,
      type: 'promotion',
      icon: Gift,
      title: 'Special Offer',
      message: 'Get 20% cashback on all purchases this week!',
      time: 'Yesterday',
      date: '2024-02-12',
      read: true,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      textColor: 'text-purple-500',
    },
    {
      id: 6,
      type: 'system',
      icon: Info,
      title: 'System Update',
      message: 'NeoWallet has been updated to version 1.0.1',
      time: 'Yesterday',
      date: '2024-02-12',
      read: true,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-500',
    },
    {
      id: 7,
      type: 'transaction',
      icon: DollarSign,
      title: 'Subscription Renewed',
      message: 'Your Netflix subscription was renewed for $15.99',
      time: '2 days ago',
      date: '2024-02-11',
      read: true,
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
      textColor: 'text-red-500',
    },
    {
      id: 8,
      type: 'achievement',
      icon: Star,
      title: 'Achievement Unlocked',
      message: 'You\'ve completed 100 transactions!',
      time: '3 days ago',
      date: '2024-02-10',
      read: true,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      textColor: 'text-yellow-500',
    },
  ])

  // Filter notifications
  const filteredNotifications = notifications.filter(notif => {
    const matchesSearch = 
      notif.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notif.message.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesType = 
      filterType === 'all' ? true :
      filterType === 'unread' ? !notif.read :
      notif.type === filterType

    return matchesSearch && matchesType
  })

  // Group by date
  const groupedNotifications = filteredNotifications.reduce((groups, notif) => {
    const date = notif.date
    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

    let dateLabel
    if (date === today) {
      dateLabel = 'Today'
    } else if (date === yesterday) {
      dateLabel = 'Yesterday'
    } else {
      dateLabel = new Date(date).toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric' 
      })
    }

    if (!groups[dateLabel]) {
      groups[dateLabel] = []
    }
    groups[dateLabel].push(notif)
    return groups
  }, {})

  // Stats
  const unreadCount = notifications.filter(n => !n.read).length

  // Mark as read
  const markAsRead = (id) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ))
  }

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  // Delete notification
  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  // Delete selected
  const deleteSelected = () => {
    setNotifications(notifications.filter(n => !selectedNotifications.includes(n.id)))
    setSelectedNotifications([])
    setShowDeleteConfirm(false)
  }

  // Toggle selection
  const toggleSelection = (id) => {
    setSelectedNotifications(prev =>
      prev.includes(id)
        ? prev.filter(nId => nId !== id)
        : [...prev, id]
    )
  }

  // Select all
  const selectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([])
    } else {
      setSelectedNotifications(filteredNotifications.map(n => n.id))
    }
  }

  return (
    <div className="min-h-screen w-full bg-darkest pb-24 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-darkest/90 backdrop-blur-xl border-b border-white/5 px-4 py-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-xl hover:bg-white/5 text-white transition-all hover:scale-110"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles size={20} className="text-accent-purple" />
                Notifications
              </h1>
              <p className="text-xs text-secondary">
                {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button
                variant="secondary"
                size="sm"
                onClick={markAllAsRead}
                leftIcon={<CheckCheck size={16} />}
              >
                Mark all read
              </Button>
            )}
            <button
              onClick={() => navigate('/settings')}
              className="p-2 rounded-xl bg-elevated hover:bg-white/5 transition-all hover:scale-110"
            >
              <Settings size={18} className="text-secondary" />
            </button>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Search & Filter */}
        <div className="space-y-3 animate-slide-up">
          <Input
            placeholder="Search notifications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search size={18} />}
          />

          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {[
              { value: 'all', label: 'All', icon: Bell },
              { value: 'unread', label: 'Unread', icon: BellOff },
              { value: 'transaction', label: 'Transactions', icon: DollarSign },
              { value: 'security', label: 'Security', icon: Shield },
              { value: 'promotion', label: 'Promotions', icon: Gift },
              { value: 'system', label: 'System', icon: Info },
            ].map((filter) => (
              <button
                key={filter.value}
                onClick={() => setFilterType(filter.value)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap hover:scale-105",
                  filterType === filter.value
                    ? "bg-accent-purple text-white"
                    : "bg-elevated text-secondary hover:text-white"
                )}
              >
                <filter.icon size={16} />
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedNotifications.length > 0 && (
          <Card className="p-4 bg-accent-purple/10 border-accent-purple/20 animate-scale-in">
            <div className="flex items-center justify-between">
              <p className="text-sm text-white">
                <span className="font-bold">{selectedNotifications.length}</span> selected
              </p>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSelectedNotifications([])}
                  leftIcon={<X size={16} />}
                >
                  Clear
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowDeleteConfirm(true)}
                  leftIcon={<Trash2 size={16} />}
                  className="hover:bg-error/20 hover:text-error"
                >
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Notifications List */}
        {filteredNotifications.length === 0 ? (
          <Card className="p-12 text-center animate-scale-in">
            <Bell size={48} className="text-secondary mx-auto mb-4" />
            <p className="text-white font-medium mb-2">No notifications</p>
            <p className="text-sm text-secondary">You're all caught up!</p>
          </Card>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedNotifications).map(([date, notifs], groupIndex) => (
              <div key={date} className="space-y-3 animate-slide-up" style={{ animationDelay: `${groupIndex * 100}ms` }}>
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-sm font-bold text-white">{date}</h3>
                  <button
                    onClick={selectAll}
                    className="text-xs text-accent-blue hover:text-accent-purple transition-colors"
                  >
                    {selectedNotifications.length === filteredNotifications.length ? 'Deselect all' : 'Select all'}
                  </button>
                </div>

                <div className="space-y-3">
                  {notifs.map((notif, index) => (
                    <Card
                      key={notif.id}
                      className={cn(
                        "p-4 transition-all cursor-pointer group relative overflow-hidden animate-fade-in",
                        !notif.read && "bg-accent-purple/5 border-accent-purple/20",
                        selectedNotifications.includes(notif.id) && "ring-2 ring-accent-purple"
                      )}
                      style={{ animationDelay: `${index * 50}ms` }}
                      onClick={() => markAsRead(notif.id)}
                    >
                      <div className={cn(
                        "absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-5 transition-opacity",
                        notif.color
                      )}></div>

                      <div className="flex items-start gap-3 relative">
                        {/* Checkbox */}
                        <input
                          type="checkbox"
                          checked={selectedNotifications.includes(notif.id)}
                          onChange={(e) => {
                            e.stopPropagation()
                            toggleSelection(notif.id)
                          }}
                          className="mt-1 w-4 h-4 rounded border-border bg-elevated text-accent-purple focus:ring-accent-purple"
                          onClick={(e) => e.stopPropagation()}
                        />

                        {/* Icon */}
                        <div className={cn(
                          "p-2.5 rounded-xl bg-gradient-to-br flex-shrink-0",
                          notif.color
                        )}>
                          <notif.icon size={20} className="text-white" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className={cn(
                              "text-sm font-medium",
                              !notif.read ? "text-white" : "text-secondary"
                            )}>
                              {notif.title}
                            </h4>
                            {!notif.read && (
                              <div className="w-2 h-2 bg-accent-purple rounded-full flex-shrink-0 mt-1 animate-pulse"></div>
                            )}
                          </div>
                          <p className="text-sm text-secondary mb-2 line-clamp-2">
                            {notif.message}
                          </p>
                          <div className="flex items-center gap-3">
                            <p className="text-xs text-muted flex items-center gap-1">
                              <Clock size={12} />
                              {notif.time}
                            </p>
                            <Badge variant="neutral" size="sm">
                              {notif.type}
                            </Badge>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {!notif.read && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                markAsRead(notif.id)
                              }}
                              className="p-2 hover:bg-white/5 rounded-lg transition-all hover:scale-110"
                              title="Mark as read"
                            >
                              <Check size={16} className="text-success" />
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteNotification(notif.id)
                            }}
                            className="p-2 hover:bg-white/5 rounded-lg transition-all hover:scale-110"
                            title="Delete"
                          >
                            <Trash2 size={16} className="text-error" />
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-sm p-6 space-y-6 animate-scale-in text-center">
            <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle size={32} className="text-error" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Delete Notifications?</h2>
              <p className="text-sm text-secondary">
                Delete {selectedNotifications.length} selected notification{selectedNotifications.length !== 1 ? 's' : ''}? This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
              <Button
                fullWidth
                onClick={deleteSelected}
                className="bg-error hover:bg-error/80"
                leftIcon={<Trash2 size={18} />}
              >
                Delete
              </Button>
            </div>
          </Card>
        </div>
      )}

      <BottomNav />

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.5s ease-out;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  )
}