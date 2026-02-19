import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Search,
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  DollarSign,
  ShoppingCart,
  Home,
  Car,
  Coffee,
  Plane,
  Gift,
  Zap,
  Smartphone,
  Music,
  Heart,
  BookOpen,
  X,
  Copy,
  Share2,
  AlertCircle,
  CheckCircle,
  Clock,
  User,
  CreditCard,
  Sparkles,
  RefreshCw,
  ChevronDown,
} from 'lucide-react'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import BottomNav from '../components/navigation/BottomNav.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatCurrency, formatDate, getRelativeTime } from '../utils/formatters.js'
import { cn } from '../lib/utils.js'

const TRANSACTION_CATEGORIES = [
  { value: 'all', label: 'All Categories', icon: DollarSign },
  { value: 'transfer', label: 'Transfer', icon: ArrowUpRight },
  { value: 'shopping', label: 'Shopping', icon: ShoppingCart },
  { value: 'food', label: 'Food & Dining', icon: Coffee },
  { value: 'transport', label: 'Transport', icon: Car },
  { value: 'bills', label: 'Bills & Utilities', icon: Zap },
  { value: 'entertainment', label: 'Entertainment', icon: Music },
  { value: 'travel', label: 'Travel', icon: Plane },
  { value: 'health', label: 'Healthcare', icon: Heart },
  { value: 'education', label: 'Education', icon: BookOpen },
  { value: 'other', label: 'Other', icon: Gift },
]

export default function TransactionsPage() {
  const navigate = useNavigate()
  const toast = useToast()

  const [transactions, setTransactions] = useState([
    {
      id: 'TXN17715213784',
      type: 'sent',
      amount: 500,
      recipient: '@charlie',
      date: new Date('2026-02-15T15:30:00'),
      category: 'Transfer',
      status: 'completed',
      icon: ArrowUpRight,
      description: 'Monthly rent payment',
    },
    {
      id: 'TXN17715213785',
      type: 'received',
      amount: 1250,
      recipient: 'Acme Corp',
      date: new Date('2026-02-14T10:15:00'),
      category: 'Transfer',
      status: 'completed',
      icon: ArrowDownLeft,
      description: 'Freelance payment',
    },
    {
      id: 'TXN17715213786',
      type: 'sent',
      amount: 89.99,
      recipient: 'Amazon',
      date: new Date('2026-02-13T18:45:00'),
      category: 'Shopping',
      status: 'completed',
      icon: ShoppingCart,
      description: 'Online shopping',
    },
    {
      id: 'TXN17715213787',
      type: 'sent',
      amount: 45.50,
      recipient: 'Uber',
      date: new Date('2026-02-13T08:20:00'),
      category: 'Transport',
      status: 'completed',
      icon: Car,
      description: 'Ride to airport',
    },
    {
      id: 'TXN17715213788',
      type: 'sent',
      amount: 125.00,
      recipient: 'Electric Company',
      date: new Date('2026-02-12T12:00:00'),
      category: 'Bills',
      status: 'completed',
      icon: Zap,
      description: 'Monthly electric bill',
    },
    {
      id: 'TXN17715213789',
      type: 'received',
      amount: 320,
      recipient: '@sarah',
      date: new Date('2026-02-11T16:30:00'),
      category: 'Transfer',
      status: 'completed',
      icon: ArrowDownLeft,
      description: 'Shared dinner expense',
    },
    {
      id: 'TXN17715213790',
      type: 'sent',
      amount: 75.20,
      recipient: 'Whole Foods',
      date: new Date('2026-02-10T14:15:00'),
      category: 'Food',
      status: 'completed',
      icon: Coffee,
      description: 'Grocery shopping',
    },
    {
      id: 'TXN17715213791',
      type: 'sent',
      amount: 15.99,
      recipient: 'Netflix',
      date: new Date('2026-02-09T09:00:00'),
      category: 'Entertainment',
      status: 'completed',
      icon: Music,
      description: 'Monthly subscription',
    },
    {
      id: 'TXN17715213792',
      type: 'received',
      amount: 850,
      recipient: 'Client Payment',
      date: new Date('2026-02-08T11:30:00'),
      category: 'Transfer',
      status: 'completed',
      icon: ArrowDownLeft,
      description: 'Design project payment',
    },
    {
      id: 'TXN17715213793',
      type: 'sent',
      amount: 220,
      recipient: 'Delta Airlines',
      date: new Date('2026-02-07T07:45:00'),
      category: 'Travel',
      status: 'pending',
      icon: Plane,
      description: 'Flight ticket',
    },
    {
      id: 'TXN17715213794',
      type: 'sent',
      amount: 35.00,
      recipient: 'Starbucks',
      date: new Date('2026-02-06T08:15:00'),
      category: 'Food',
      status: 'completed',
      icon: Coffee,
      description: 'Coffee and breakfast',
    },
    {
      id: 'TXN17715213795',
      type: 'received',
      amount: 2500,
      recipient: 'Salary Deposit',
      date: new Date('2026-02-05T00:00:00'),
      category: 'Transfer',
      status: 'completed',
      icon: ArrowDownLeft,
      description: 'Monthly salary',
    },
  ])

  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const [showFilters, setShowFilters] = useState(false)
  const [dateRange, setDateRange] = useState('all')
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Stats
  const totalIncome = transactions.filter(t => t.type === 'received').reduce((acc, t) => acc + t.amount, 0)
  const totalExpense = transactions.filter(t => t.type === 'sent').reduce((acc, t) => acc + t.amount, 0)
  const netBalance = totalIncome - totalExpense
  const pendingTransactions = transactions.filter(t => t.status === 'pending').length

  // Filter transactions
  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = 
      tx.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.id.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesType = 
      filterType === 'all' ? true :
      filterType === 'sent' ? tx.type === 'sent' :
      filterType === 'received' ? tx.type === 'received' :
      filterType === 'pending' ? tx.status === 'pending' : true

    const matchesCategory = 
      filterCategory === 'all' ? true : tx.category.toLowerCase() === filterCategory.toLowerCase()

    const matchesDate = (() => {
      if (dateRange === 'all') return true
      const txDate = new Date(tx.date)
      const now = new Date()
      
      switch (dateRange) {
        case 'today':
          return txDate.toDateString() === now.toDateString()
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          return txDate >= weekAgo
        case 'month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          return txDate >= monthAgo
        default:
          return true
      }
    })()

    return matchesSearch && matchesType && matchesCategory && matchesDate
  })

  // Group by date
  const groupedTransactions = filteredTransactions.reduce((groups, tx) => {
    const date = tx.date.toDateString()
    const today = new Date().toDateString()
    const yesterday = new Date(Date.now() - 86400000).toDateString()

    let dateLabel
    if (date === today) {
      dateLabel = 'Today'
    } else if (date === yesterday) {
      dateLabel = 'Yesterday'
    } else {
      dateLabel = tx.date.toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric',
        year: tx.date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
      })
    }

    if (!groups[dateLabel]) {
      groups[dateLabel] = []
    }
    groups[dateLabel].push(tx)
    return groups
  }, {})

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
      toast.success('Transactions refreshed!')
    }, 1000)
  }

  const handleExport = () => {
    toast.info('Exporting transactions...')
    setTimeout(() => toast.success('Transactions exported!'), 1500)
  }

  const getCategoryIcon = (category) => {
    const cat = TRANSACTION_CATEGORIES.find(c => c.label === category)
    return cat ? cat.icon : DollarSign
  }

  return (
    <div className="min-h-screen w-full bg-darkest pb-24 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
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
                <Sparkles size={20} className="text-accent-purple animate-pulse" />
                Transactions
              </h1>
              <p className="text-xs text-secondary">
                {filteredTransactions.length} transactions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              className={cn(
                "p-2 rounded-xl bg-elevated hover:bg-white/5 transition-all hover:scale-110",
                isRefreshing && "animate-spin"
              )}
            >
              <RefreshCw size={18} className="text-secondary" />
            </button>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleExport}
              leftIcon={<Download size={16} />}
            >
              Export
            </Button>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Overview Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-slide-up">
          {[
            {
              label: 'Total Income',
              value: formatCurrency(totalIncome),
              icon: TrendingUp,
              color: 'from-green-500 to-emerald-500',
              change: '+12.5%',
            },
            {
              label: 'Total Expense',
              value: formatCurrency(totalExpense),
              icon: TrendingDown,
              color: 'from-red-500 to-pink-500',
              change: '-8.3%',
            },
            {
              label: 'Net Balance',
              value: formatCurrency(netBalance),
              icon: DollarSign,
              color: netBalance >= 0 ? 'from-blue-500 to-cyan-500' : 'from-orange-500 to-red-500',
              change: netBalance >= 0 ? 'Positive' : 'Negative',
            },
            {
              label: 'Pending',
              value: pendingTransactions,
              icon: Clock,
              color: 'from-purple-500 to-pink-500',
              change: 'In Progress',
            },
          ].map((stat, i) => (
            <Card key={i} className="p-4 hover:scale-105 transition-all group relative overflow-hidden">
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity", stat.color)}></div>
              <div className="relative">
                <div className={cn("p-2 rounded-xl w-fit mb-3 bg-gradient-to-br", stat.color)}>
                  <stat.icon size={18} className="text-white" />
                </div>
                <p className="text-xs text-secondary mb-1">{stat.label}</p>
                <p className="text-xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-xs text-muted">{stat.change}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="space-y-3 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <Input
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search size={18} />}
          />

          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {[
              { value: 'all', label: 'All' },
              { value: 'sent', label: 'Sent' },
              { value: 'received', label: 'Received' },
              { value: 'pending', label: 'Pending' },
            ].map((filter) => (
              <button
                key={filter.value}
                onClick={() => setFilterType(filter.value)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap hover:scale-105",
                  filterType === filter.value
                    ? "bg-accent-purple text-white"
                    : "bg-elevated text-secondary hover:text-white"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Advanced Filters */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-elevated hover:bg-white/5 text-white transition-all w-full justify-center"
          >
            <Filter size={16} />
            <span className="text-sm font-medium">
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </span>
            <ChevronDown size={16} className={cn("transition-transform", showFilters && "rotate-180")} />
          </button>

          {showFilters && (
            <Card className="p-4 space-y-3 animate-scale-in">
              <div>
                <label className="text-xs font-medium text-secondary mb-2 block">Category</label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full bg-elevated border border-border rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-accent-purple transition-all"
                >
                  {TRANSACTION_CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-secondary mb-2 block">Date Range</label>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full bg-elevated border border-border rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-accent-purple transition-all"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">Last 7 Days</option>
                  <option value="month">Last 30 Days</option>
                </select>
              </div>

              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => {
                  setFilterType('all')
                  setFilterCategory('all')
                  setDateRange('all')
                  setSearchQuery('')
                  toast.success('Filters cleared!')
                }}
                leftIcon={<X size={16} />}
              >
                Clear All Filters
              </Button>
            </Card>
          )}
        </div>

        {/* Transactions List */}
        {filteredTransactions.length === 0 ? (
          <Card className="p-12 text-center animate-scale-in">
            <DollarSign size={48} className="text-secondary mx-auto mb-4" />
            <p className="text-white font-medium mb-2">No transactions found</p>
            <p className="text-sm text-secondary">
              {searchQuery ? 'Try adjusting your search or filters' : 'Your transactions will appear here'}
            </p>
          </Card>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedTransactions).map(([date, txs], groupIndex) => (
              <div key={date} className="space-y-3 animate-slide-up" style={{ animationDelay: `${(groupIndex + 2) * 100}ms` }}>
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-sm font-bold text-white">{date}</h3>
                  <p className="text-xs text-secondary">{txs.length} transactions</p>
                </div>

                <div className="space-y-3">
                  {txs.map((tx, index) => {
                    const CategoryIcon = getCategoryIcon(tx.category)
                    
                    return (
                      <Card
                        key={tx.id}
                        className="p-4 hover:scale-[1.01] transition-all cursor-pointer animate-fade-in group"
                        style={{ animationDelay: `${index * 50}ms` }}
                        onClick={() => setSelectedTransaction(tx)}
                      >
                        <div className="flex items-center gap-4">
                          <div className={cn(
                            "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br group-hover:scale-110 transition-all",
                            tx.type === 'received' 
                              ? 'from-green-500 to-emerald-500'
                              : 'from-blue-500 to-cyan-500'
                          )}>
                            <CategoryIcon size={24} className="text-white" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="text-sm font-bold text-white truncate">{tx.recipient}</p>
                              {tx.status === 'pending' && (
                                <Badge variant="warning" size="sm">Pending</Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <p className="text-xs text-secondary">{tx.description}</p>
                              <span className="text-xs text-muted">•</span>
                              <p className="text-xs text-muted">{getRelativeTime(tx.date)}</p>
                            </div>
                          </div>

                          <div className="text-right flex-shrink-0">
                            <p className={cn(
                              "text-lg font-bold",
                              tx.type === 'received' ? 'text-success' : 'text-white'
                            )}>
                              {tx.type === 'received' ? '+' : '-'}{formatCurrency(tx.amount)}
                            </p>
                            <p className="text-xs text-secondary capitalize">{tx.category}</p>
                          </div>
                        </div>
                      </Card>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setSelectedTransaction(null)}>
          <Card className="w-full max-w-md p-6 space-y-6 animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Transaction Details</h2>
              <button
                onClick={() => setSelectedTransaction(null)}
                className="p-2 hover:bg-white/5 rounded-xl transition-colors"
              >
                <X size={20} className="text-secondary" />
              </button>
            </div>

            {/* Transaction Icon & Amount */}
            <div className="flex flex-col items-center py-4">
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center mb-4 bg-gradient-to-br",
                selectedTransaction.type === 'received' 
                  ? 'from-green-500 to-emerald-500'
                  : 'from-blue-500 to-cyan-500'
              )}>
                {React.createElement(getCategoryIcon(selectedTransaction.category), { size: 32, className: 'text-white' })}
              </div>
              <h3 className="text-4xl font-bold text-white mb-2">
                {selectedTransaction.type === 'received' ? '+' : '-'}{formatCurrency(selectedTransaction.amount)}
              </h3>
              <p className="text-sm text-secondary">
                {selectedTransaction.type === 'received' ? 'Transfer from' : 'Transfer to'} {selectedTransaction.recipient}
              </p>
            </div>

            {/* Transaction Info */}
            <div className="space-y-3">
              {[
                { 
                  label: 'Transaction ID', 
                  value: selectedTransaction.id, 
                  copy: true 
                },
                { 
                  label: 'Date & Time', 
                  value: formatDate(selectedTransaction.date, 'long') + ' at ' + new Date(selectedTransaction.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) 
                },
                { 
                  label: 'Category', 
                  value: selectedTransaction.category 
                },
                { 
                  label: 'Recipient', 
                  value: selectedTransaction.recipient 
                },
                { 
                  label: 'Description', 
                  value: selectedTransaction.description 
                },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-start p-3 bg-elevated rounded-xl">
                  <span className="text-sm text-secondary flex-shrink-0 mr-3">{item.label}</span>
                  <div className="flex items-center gap-2 text-right">
                    <span className="text-sm font-medium text-white break-all">{item.value}</span>
                    {item.copy && (
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(item.value)
                          toast.success('Transaction ID copied!')
                        }}
                        className="p-1.5 hover:bg-white/5 rounded-lg transition-colors flex-shrink-0"
                      >
                        <Copy size={14} className="text-accent-blue" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <button
                onClick={() => {
                  toast.info('Downloading receipt...')
                  setTimeout(() => toast.success('Receipt downloaded!'), 1000)
                }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-white/10 bg-elevated hover:bg-white/5 transition-all hover:scale-105 group"
              >
                <div className="p-2.5 rounded-xl bg-accent-blue/10 group-hover:bg-accent-blue/20 transition-colors">
                  <Download size={20} className="text-accent-blue" />
                </div>
                <span className="text-xs font-medium text-white">Download</span>
              </button>

              <button
                onClick={() => {
                  toast.info('Opening share options...')
                }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-white/10 bg-elevated hover:bg-white/5 transition-all hover:scale-105 group"
              >
                <div className="p-2.5 rounded-xl bg-accent-purple/10 group-hover:bg-accent-purple/20 transition-colors">
                  <Share2 size={20} className="text-accent-purple" />
                </div>
                <span className="text-xs font-medium text-white">Share</span>
              </button>

              <button
                onClick={() => {
                  toast.warning('Report submitted!')
                }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-white/10 bg-elevated hover:bg-white/5 transition-all hover:scale-105 group"
              >
                <div className="p-2.5 rounded-xl bg-error/10 group-hover:bg-error/20 transition-colors">
                  <AlertCircle size={20} className="text-error" />
                </div>
                <span className="text-xs font-medium text-white">Report</span>
              </button>
            </div>

            {/* Status */}
            <div className="pt-4 border-t border-white/5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">Status</span>
                <Badge variant={selectedTransaction.status === 'completed' ? 'success' : 'warning'} size="sm">
                  <CheckCircle size={12} className="mr-1" />
                  {selectedTransaction.status}
                </Badge>
              </div>
            </div>
          </Card>
        </div>
      )}

      <BottomNav />

      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scale-in { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
        .animate-slide-up { animation: slide-up 0.5s ease-out; }
        .delay-1000 { animation-delay: 1s; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  )
}