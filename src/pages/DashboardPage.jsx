import React, { useState, useEffect } from 'react'
import {
  Bell,
  ArrowUpRight,
  ArrowDownLeft,
  TrendingUp,
  TrendingDown,
  Eye,
  EyeOff,
  RefreshCw,
  Plus,
  ArrowRight,
  CreditCard,
  Zap,
  Send,
  Wallet,
  Download,
  Activity,
  DollarSign,
  TrendingDown as TrendDown,
  Sparkles,
  Target,
  PiggyBank,
  Clock,
  CheckCircle,
  Shield,
  Search,
  AlertCircle,
  Info,
  Gift,
  Calendar,
  TrendingUp as TrendUp,
  Percent,
  BarChart3,
  PieChart,
} from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Avatar from '../components/ui/Avatar.jsx'
import Badge from '../components/ui/Badge.jsx'
import BottomNav from '../components/navigation/BottomNav.jsx'
import CashFlowChart from '../components/charts/CashFlowChart.jsx'
import SearchModal from '../components/search/SearchModal.jsx'
import { Link } from 'react-router-dom'
import { cn } from '../lib/utils.js'
import { useToast } from '../context/ToastContext.jsx'
import { useBalance } from '../context/BalanceContext.jsx'
import { formatCurrency, formatPercentage, getRelativeTime } from '../utils/formatters.js'

export default function DashboardPage() {
  const toast = useToast()
  const { balance, transactions } = useBalance()
  
  const [balanceVisible, setBalanceVisible] = useState(true)
  const [greeting, setGreeting] = useState('Good Morning')
  const [notifications, setNotifications] = useState(3)
  const [chartPeriod, setChartPeriod] = useState('week')
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 })
  const [showSearch, setShowSearch] = useState(false)

  // Animated counter for balance
  const [displayBalance, setDisplayBalance] = useState(0)

  // Goals state
  const [savingsGoals, setSavingsGoals] = useState([
    { id: 1, name: 'Vacation Fund', target: 5000, current: 3200, icon: '✈️', color: 'from-blue-500 to-cyan-500' },
    { id: 2, name: 'Emergency Fund', target: 10000, current: 7500, icon: '🛡️', color: 'from-green-500 to-emerald-500' },
    { id: 3, name: 'New Laptop', target: 2000, current: 800, icon: '💻', color: 'from-purple-500 to-pink-500' },
  ])

  // Budget categories
  const [budgetCategories, setBudgetCategories] = useState([
    { name: 'Food & Dining', spent: 420, budget: 500, color: 'from-orange-500 to-yellow-500' },
    { name: 'Shopping', spent: 380, budget: 400, color: 'from-pink-500 to-rose-500' },
    { name: 'Transportation', spent: 150, budget: 200, color: 'from-blue-500 to-cyan-500' },
  ])

  // Upcoming bills
  const [upcomingBills, setUpcomingBills] = useState([
    { id: 1, name: 'Netflix', amount: 15.99, dueDate: '2024-02-18', icon: 'N', color: 'from-red-500 to-pink-500' },
    { id: 2, name: 'Electric Bill', amount: 125.50, dueDate: '2024-02-20', icon: 'E', color: 'from-yellow-500 to-orange-500' },
  ])

  // Insights
  const [insights, setInsights] = useState([
    { 
      type: 'success', 
      message: 'Great job! You saved $500 this month', 
      icon: TrendingUp,
      color: 'success'
    },
    { 
      type: 'warning', 
      message: 'You spent 20% more on food this month', 
      icon: AlertCircle,
      color: 'warning'
    },
    { 
      type: 'info', 
      message: 'Netflix bill due in 3 days', 
      icon: Calendar,
      color: 'info'
    },
  ])

  useEffect(() => {
    if (balanceVisible) {
      const duration = 1500
      const steps = 60
      const increment = balance / steps
      let current = 0
      
      const timer = setInterval(() => {
        current += increment
        if (current >= balance) {
          setDisplayBalance(balance)
          clearInterval(timer)
        } else {
          setDisplayBalance(current)
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [balance, balanceVisible])

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Good Morning')
    else if (hour < 18) setGreeting('Good Afternoon')
    else setGreeting('Good Evening')
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setShowSearch(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    setCardTilt({ x: rotateX, y: rotateY })
  }

  const handleCardMouseLeave = () => {
    setCardTilt({ x: 0, y: 0 })
  }

  // Calculate stats
  const stats = {
    income: transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0),
    expense: Math.abs(transactions.filter(t => t.type === 'expense' || t.type === 'transfer').reduce((acc, t) => acc + t.amount, 0)),
    pending: transactions.filter(t => t.status === 'pending').length,
    savingsRate: 0,
  }

  // Calculate savings rate
  if (stats.income > 0) {
    const savings = stats.income - stats.expense
    stats.savingsRate = (savings / stats.income) * 100
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
      toast.success('Dashboard refreshed!')
    }, 1000)
  }

  const quickActions = [
    {
      icon: Send,
      label: 'Send',
      link: '/transfer',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Download,
      label: 'Receive',
      onClick: () => toast.info('QR Code generated!'),
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: CreditCard,
      label: 'Cards',
      link: '/cards',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Shield,
      label: 'Admin',
      link: '/admin',
      gradient: 'from-orange-500 to-yellow-500',
    },
  ]

  const statsCards = [
    {
      icon: TrendingUp,
      label: 'Total Income',
      value: formatCurrency(stats.income),
      change: '+12.5%',
      trend: 'up',
      color: 'success',
      gradient: 'from-green-500/20 to-emerald-500/20',
      bgGradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: TrendDown,
      label: 'Total Expense',
      value: formatCurrency(stats.expense),
      change: '-8.3%',
      trend: 'down',
      color: 'error',
      gradient: 'from-red-500/20 to-pink-500/20',
      bgGradient: 'from-red-500 to-pink-500',
    },
  ]

  // Financial Overview Cards
  const financialOverview = [
    {
      icon: Wallet,
      label: 'Net Worth',
      value: formatCurrency(balance + 8920),
      subtext: 'All accounts',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Percent,
      label: 'Savings Rate',
      value: formatPercentage(stats.savingsRate),
      subtext: 'This month',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Target,
      label: 'Budget Left',
      value: formatCurrency(1100 - stats.expense),
      subtext: 'Monthly budget',
      color: 'from-blue-500 to-cyan-500',
    },
  ]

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
          <div className="flex items-center space-x-3">
            <Link to="/profile" className="group">
              <div className="relative">
                <Avatar
                  name="Alex Morgan"
                  className="ring-2 ring-accent-purple/50 group-hover:ring-accent-purple transition-all group-hover:scale-110"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-darkest"></div>
              </div>
            </Link>
            <div>
              <p className="text-xs text-secondary animate-fade-in">{greeting},</p>
              <h2 className="text-sm font-bold text-white animate-slide-up">Alex Morgan</h2>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSearch(true)}
              className="p-2 rounded-xl bg-elevated hover:bg-white/10 transition-all hover:scale-110"
              title="Search (⌘K)"
            >
              <Search size={18} className="text-secondary" />
            </button>
            
            <button 
              onClick={handleRefresh}
              className={cn(
                "p-2 rounded-xl bg-elevated hover:bg-white/10 transition-all hover:scale-110",
                isRefreshing && "animate-spin"
              )}
            >
              <RefreshCw size={18} className="text-secondary" />
            </button>
            
            <Link to="/notifications">
              <button className="relative p-2 rounded-xl bg-elevated hover:bg-white/10 transition-all hover:scale-110 group">
                <Bell size={20} className="text-secondary group-hover:text-white transition-colors" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full text-[10px] text-white flex items-center justify-center font-bold animate-bounce">
                    {notifications}
                  </span>
                )}
              </button>
            </Link>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Main Balance Card */}
        <div
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
          style={{
            transform: `perspective(1000px) rotateX(${cardTilt.x}deg) rotateY(${cardTilt.y}deg)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          <Card variant="gradient" className="relative overflow-hidden p-6 hover:shadow-2xl hover:shadow-accent-purple/20 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 via-accent-blue/20 to-success/20 animate-gradient-shift"></div>
            
            <div className="absolute top-10 left-10 w-2 h-2 bg-white/20 rounded-full animate-float"></div>
            <div className="absolute top-20 right-20 w-3 h-3 bg-white/10 rounded-full animate-float-delayed"></div>
            <div className="absolute bottom-10 left-1/3 w-2 h-2 bg-white/15 rounded-full animate-float-slow"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={16} className="text-warning animate-pulse" />
                    <span className="text-white/70 text-sm font-medium">Total Balance</span>
                  </div>
                  <Badge variant="success" size="sm" className="bg-white/10 text-white border-white/20 backdrop-blur-sm">
                    +2.4% <TrendingUp size={10} className="ml-1" />
                  </Badge>
                </div>
                <button
                  onClick={() => setBalanceVisible(!balanceVisible)}
                  className="p-2.5 hover:bg-white/10 rounded-xl transition-all hover:scale-110 backdrop-blur-sm"
                >
                  {balanceVisible ? <Eye size={18} className="text-white/70" /> : <EyeOff size={18} className="text-white/70" />}
                </button>
              </div>
              
              <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
                {balanceVisible ? formatCurrency(displayBalance) : '••••••'}
              </h1>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                {statsCards.map((stat, index) => (
                  <div key={index} className={cn("p-3 rounded-xl backdrop-blur-sm bg-gradient-to-br border border-white/10 transition-all hover:scale-105", stat.gradient)}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className={cn("p-1.5 rounded-lg bg-gradient-to-br", stat.bgGradient)}>
                        <stat.icon size={14} className="text-white" />
                      </div>
                      <span className="text-xs text-white/70">{stat.label}</span>
                    </div>
                    <p className={cn("text-xl font-bold mb-1", stat.color === 'success' ? 'text-success' : 'text-error')}>
                      {stat.value}
                    </p>
                    <Badge variant={stat.trend === 'up' ? 'success' : 'error'} size="sm">{stat.change}</Badge>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-3">
                {quickActions.map((action, index) => (
                  action.link ? (
                    <Link key={index} to={action.link} className="group flex flex-col items-center space-y-2">
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg relative overflow-hidden bg-gradient-to-br", action.gradient)}>
                        <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-all"></div>
                        <action.icon className="text-white relative z-10" size={22} />
                      </div>
                      <span className="text-xs text-white/80 font-medium">{action.label}</span>
                    </Link>
                  ) : (
                    <button key={index} onClick={action.onClick} className="group flex flex-col items-center space-y-2">
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg relative overflow-hidden bg-gradient-to-br", action.gradient)}>
                        <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-all"></div>
                        <action.icon className="text-white relative z-10" size={22} />
                      </div>
                      <span className="text-xs text-white/80 font-medium">{action.label}</span>
                    </button>
                  )
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Financial Overview */}
        <div className="grid grid-cols-3 gap-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
          {financialOverview.map((item, index) => (
            <Card key={index} className="p-4 hover:scale-105 transition-all">
              <div className={cn("w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center mb-3", item.color)}>
                <item.icon size={20} className="text-white" />
              </div>
              <p className="text-xs text-secondary mb-1">{item.label}</p>
              <p className="text-xl font-bold text-white mb-1">{item.value}</p>
              <p className="text-xs text-muted">{item.subtext}</p>
            </Card>
          ))}
        </div>

        {/* Insights */}
        <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
          <h3 className="text-sm font-bold text-white mb-3 px-2 flex items-center gap-2">
            <Sparkles size={16} className="text-accent-purple" />
            Smart Insights
          </h3>
          <div className="space-y-2">
            {insights.map((insight, index) => (
              <Card key={index} className={cn("p-3 flex items-start gap-3", 
                insight.type === 'success' ? 'bg-success/5 border-success/20' :
                insight.type === 'warning' ? 'bg-warning/5 border-warning/20' :
                'bg-accent-blue/5 border-accent-blue/20'
              )}>
                <div className={cn("p-2 rounded-lg", 
                  insight.color === 'success' ? 'bg-success/10' :
                  insight.color === 'warning' ? 'bg-warning/10' :
                  'bg-accent-blue/10'
                )}>
                  <insight.icon size={16} className={cn(
                    insight.color === 'success' ? 'text-success' :
                    insight.color === 'warning' ? 'text-warning' :
                    'text-accent-blue'
                  )} />
                </div>
                <p className="text-sm text-white flex-1">{insight.message}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Savings Goals */}
        <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center justify-between mb-3 px-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Target size={16} className="text-accent-purple" />
              Savings Goals
            </h3>
            <Link to="/goals" className="text-xs text-accent-blue hover:text-accent-purple transition-colors">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {savingsGoals.map((goal) => {
              const progress = (goal.current / goal.target) * 100
              return (
                <Card key={goal.id} className="p-4 hover:scale-[1.02] transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center text-xl", goal.color)}>
                        {goal.icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{goal.name}</p>
                        <p className="text-xs text-secondary">{formatCurrency(goal.current)} of {formatCurrency(goal.target)}</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-white">{Math.round(progress)}%</p>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className={cn("h-full bg-gradient-to-r transition-all duration-500 rounded-full", goal.color)} style={{ width: `${progress}%` }}></div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Budget Tracker */}
        <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-between mb-3 px-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart3 size={16} className="text-accent-purple" />
              Budget Tracker
            </h3>
            <Link to="/budget" className="text-xs text-accent-blue hover:text-accent-purple transition-colors">
              Manage →
            </Link>
          </div>
          <div className="space-y-3">
            {budgetCategories.map((category, index) => {
              const percentage = (category.spent / category.budget) * 100
              const isOverBudget = percentage > 100
              return (
                <Card key={index} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-white">{category.name}</p>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{formatCurrency(category.spent)}</p>
                      <p className="text-xs text-secondary">of {formatCurrency(category.budget)}</p>
                    </div>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className={cn("h-full transition-all duration-500 rounded-full bg-gradient-to-r", 
                      isOverBudget ? 'from-red-500 to-pink-500' : category.color
                    )} style={{ width: `${Math.min(percentage, 100)}%` }}></div>
                  </div>
                  {isOverBudget && (
                    <p className="text-xs text-error mt-2">Over budget by {formatCurrency(category.spent - category.budget)}</p>
                  )}
                </Card>
              )
            })}
          </div>
        </div>

        {/* Upcoming Bills */}
        <div className="animate-slide-up" style={{ animationDelay: '500ms' }}>
          <h3 className="text-sm font-bold text-white mb-3 px-2 flex items-center gap-2">
            <Calendar size={16} className="text-accent-purple" />
            Upcoming Bills
          </h3>
          <div className="space-y-2">
            {upcomingBills.map((bill) => {
              const daysUntilDue = Math.ceil((new Date(bill.dueDate) - new Date()) / (1000 * 60 * 60 * 24))
              return (
                <Card key={bill.id} className="p-3 flex items-center justify-between hover:scale-[1.02] transition-all">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center font-bold", bill.color)}>
                      <span className="text-white">{bill.icon}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{bill.name}</p>
                      <p className="text-xs text-secondary">Due in {daysUntilDue} days</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">{formatCurrency(bill.amount)}</p>
                    <Badge variant={daysUntilDue <= 3 ? 'warning' : 'neutral'} size="sm">
                      {new Date(bill.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </Badge>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Cash Flow Chart */}
        <section className="animate-slide-up" style={{ animationDelay: '600ms' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity size={20} className="text-accent-purple" />
              Cash Flow
            </h3>
            <select 
              value={chartPeriod}
              onChange={(e) => setChartPeriod(e.target.value)}
              className="bg-elevated border border-white/10 rounded-xl text-xs text-secondary px-3 py-2 outline-none focus:border-accent-purple transition-all hover:bg-white/5"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
          <Card className="p-4 hover:shadow-lg hover:shadow-accent-purple/5 transition-all">
            <div style={{ width: '100%', height: '300px', minHeight: '300px' }}>
              <CashFlowChart />
            </div>
          </Card>
        </section>

        {/* Recent Transactions */}
        <section className="animate-slide-up" style={{ animationDelay: '700ms' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Wallet size={20} className="text-accent-blue" />
              Recent Activity
            </h3>
            <Link to="/transactions" className="text-xs text-accent-blue hover:text-accent-purple transition-colors flex items-center gap-1 group">
              View All <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="space-y-3">
            {transactions.slice(0, 4).map((tx, index) => (
              <Card key={tx.id} padding="sm" className={cn("transition-all cursor-pointer group hover:scale-[1.02] hover:shadow-lg relative overflow-hidden animate-fade-in")} style={{ animationDelay: `${index * 100}ms` }}>
                <div className={cn("absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-5 transition-opacity", tx.color)}></div>
                <div className="flex items-center justify-between relative">
                  <div className="flex items-center space-x-3">
                    <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg transition-all group-hover:scale-110 bg-gradient-to-br shadow-lg', tx.color)}>
                      <span className="text-white">{tx.icon}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white group-hover:text-accent-purple transition-colors">{tx.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-xs text-muted">{tx.time || tx.date}</p>
                        <span className="text-xs text-secondary">•</span>
                        <p className="text-xs text-secondary">{tx.category}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn('text-base font-bold mb-1', tx.type === 'income' ? 'text-success' : 'text-white')}>
                      {tx.type === 'income' ? '+' : ''}{formatCurrency(Math.abs(tx.amount))}
                    </p>
                    <Badge variant={tx.status === 'pending' ? 'warning' : 'success'} size="sm">
                      {tx.status === 'pending' ? <Clock size={10} className="mr-1" /> : <CheckCircle size={10} className="mr-1" />}
                      {tx.status}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <SearchModal isOpen={showSearch} onClose={() => setShowSearch(false)} />
      <BottomNav />

      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 4s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 5s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
        .delay-1000 { animation-delay: 1s; }
      `}</style>
    </div>
  )
}


