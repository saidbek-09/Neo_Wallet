import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Users,
  Activity,
  DollarSign,
  Settings,
  Shield,
  Search,
  Filter,
  Download,
  RefreshCw,
  Sparkles,
  Zap,
  Target,
  Server,
  Database,
  Cpu,
  HardDrive,
  Wifi,
  AlertTriangle,
  Info,
  ChevronRight,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  Bell,
  Globe,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Lock,
  Unlock,
  Award,
  PieChart,
  Map,
  Layers,
} from 'lucide-react'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import CashFlowChart from '../components/charts/CashFlowChart.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatCurrency, formatNumber } from '../utils/formatters.js'
import { cn } from '../lib/utils.js'

export default function AdminAnalyticsPage() {
  const toast = useToast()

  const [isRefreshing, setIsRefreshing] = useState(false)
  const [timeRange, setTimeRange] = useState('7d')
  const [notifications, setNotifications] = useState(3)
  const [chartPeriod, setChartPeriod] = useState('weekly')
  const [liveMode, setLiveMode] = useState(true)

  const [displayMetrics, setDisplayMetrics] = useState({
    totalUsers: 0,
    systemVolume: 0,
    pendingApprovals: 0,
    activeSessions: 0,
    revenue: 0,
    successRate: 0,
  })

  const [metrics, setMetrics] = useState({
    totalUsers: 24500,
    userGrowth: 12,
    systemVolume: 4200000,
    volumeGrowth: 5.4,
    pendingApprovals: 142,
    activeSessions: 1247,
    uptime: 99.9,
    revenue: 892400,
    revenueGrowth: 18.2,
    successRate: 98.7,
    failedTx: 23,
    newUsersToday: 348,
  })

  const [systemHealth, setSystemHealth] = useState({
    apiLatency: 24,
    databaseLoad: 45,
    errorRate: 0.02,
    cpuUsage: 32,
    memoryUsage: 58,
    diskUsage: 67,
    networkIn: 124,
    networkOut: 89,
  })

  const [activities, setActivities] = useState([
    {
      id: 1,
      type: 'success',
      icon: CheckCircle,
      message: 'Scheduled backup completed successfully',
      time: '2 minutes ago',
      details: 'Database backup (2.4GB)',
    },
    {
      id: 2,
      type: 'warning',
      icon: AlertTriangle,
      message: 'High latency detected in US-East region',
      time: '5 minutes ago',
      details: 'Average response time: 450ms',
    },
    {
      id: 3,
      type: 'success',
      icon: TrendingUp,
      message: 'New user registration spike',
      time: '12 minutes ago',
      details: '+234 users in last hour',
    },
    {
      id: 4,
      type: 'info',
      icon: Info,
      message: 'System maintenance scheduled',
      time: '1 hour ago',
      details: 'Tomorrow at 2:00 AM UTC',
    },
    {
      id: 5,
      type: 'success',
      icon: Zap,
      message: 'Payment gateway updated',
      time: '3 hours ago',
      details: 'Version 2.4.1 deployed',
    },
    {
      id: 6,
      type: 'warning',
      icon: AlertCircle,
      message: 'Unusual login attempt blocked',
      time: '4 hours ago',
      details: 'IP: 192.168.x.x blocked',
    },
  ])

  // Top countries data
  const topCountries = [
    { country: 'United States', users: 8420, percentage: 34.4, flag: '🇺🇸' },
    { country: 'United Kingdom', users: 3150, percentage: 12.9, flag: '🇬🇧' },
    { country: 'Germany', users: 2890, percentage: 11.8, flag: '🇩🇪' },
    { country: 'Canada', users: 2340, percentage: 9.6, flag: '🇨🇦' },
    { country: 'Australia', users: 1980, percentage: 8.1, flag: '🇦🇺' },
  ]

  // Revenue by category
  const revenueCategories = [
    { name: 'Transfer Fees', amount: 342000, percentage: 38, color: 'from-blue-500 to-cyan-500' },
    { name: 'Card Services', amount: 267000, percentage: 30, color: 'from-purple-500 to-pink-500' },
    { name: 'Premium Plans', amount: 178000, percentage: 20, color: 'from-green-500 to-emerald-500' },
    { name: 'Other', amount: 105000, percentage: 12, color: 'from-orange-500 to-yellow-500' },
  ]

  // Animated counter
  useEffect(() => {
    const targets = {
      totalUsers: metrics.totalUsers,
      systemVolume: metrics.systemVolume,
      pendingApprovals: metrics.pendingApprovals,
      activeSessions: metrics.activeSessions,
      revenue: metrics.revenue,
      successRate: metrics.successRate,
    }

    const duration = 2000
    const steps = 60
    let step = 0

    const timer = setInterval(() => {
      step++
      const progress = Math.min(step / steps, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      setDisplayMetrics({
        totalUsers: targets.totalUsers * eased,
        systemVolume: targets.systemVolume * eased,
        pendingApprovals: targets.pendingApprovals * eased,
        activeSessions: targets.activeSessions * eased,
        revenue: targets.revenue * eased,
        successRate: targets.successRate * eased,
      })

      if (step >= steps) clearInterval(timer)
    }, duration / steps)

    return () => clearInterval(timer)
  }, [])

  // Live update
  useEffect(() => {
    if (!liveMode) return
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        activeSessions: Math.max(1000, prev.activeSessions + Math.floor(Math.random() * 20 - 10)),
      }))
      setSystemHealth(prev => ({
        ...prev,
        cpuUsage: Math.max(20, Math.min(80, prev.cpuUsage + Math.floor(Math.random() * 10 - 5))),
        apiLatency: Math.max(10, Math.min(100, prev.apiLatency + Math.floor(Math.random() * 10 - 5))),
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [liveMode])

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setMetrics(prev => ({
        ...prev,
        totalUsers: prev.totalUsers + Math.floor(Math.random() * 10),
        activeSessions: prev.activeSessions + Math.floor(Math.random() * 20 - 10),
      }))
      setIsRefreshing(false)
      toast.success('Analytics refreshed!')
    }, 1000)
  }

  const handleExportReport = (format) => {
    toast.info(`Exporting analytics report as ${format}...`)
    setTimeout(() => toast.success(`Report exported as ${format}!`), 1500)
  }

  const getHealthStatus = (value, thresholds) => {
    if (value < thresholds.good) return { label: 'Excellent', color: 'text-success' }
    if (value < thresholds.warning) return { label: 'Normal', color: 'text-success' }
    if (value < thresholds.danger) return { label: 'Warning', color: 'text-warning' }
    return { label: 'Critical', color: 'text-error' }
  }

  const healthMetrics = [
    {
      icon: Wifi,
      label: 'API Latency',
      value: systemHealth.apiLatency,
      display: `${systemHealth.apiLatency}ms`,
      max: 200,
      gradient: 'from-blue-500 to-cyan-500',
      status: getHealthStatus(systemHealth.apiLatency, { good: 50, warning: 100, danger: 150 }),
    },
    {
      icon: Database,
      label: 'Database Load',
      value: systemHealth.databaseLoad,
      display: `${systemHealth.databaseLoad}%`,
      max: 100,
      gradient: 'from-purple-500 to-pink-500',
      status: getHealthStatus(systemHealth.databaseLoad, { good: 50, warning: 70, danger: 90 }),
    },
    {
      icon: Cpu,
      label: 'CPU Usage',
      value: systemHealth.cpuUsage,
      display: `${systemHealth.cpuUsage}%`,
      max: 100,
      gradient: 'from-indigo-500 to-purple-500',
      status: getHealthStatus(systemHealth.cpuUsage, { good: 40, warning: 70, danger: 90 }),
    },
    {
      icon: HardDrive,
      label: 'Memory',
      value: systemHealth.memoryUsage,
      display: `${systemHealth.memoryUsage}%`,
      max: 100,
      gradient: 'from-orange-500 to-yellow-500',
      status: getHealthStatus(systemHealth.memoryUsage, { good: 50, warning: 75, danger: 90 }),
    },
    {
      icon: HardDrive,
      label: 'Disk Usage',
      value: systemHealth.diskUsage,
      display: `${systemHealth.diskUsage}%`,
      max: 100,
      gradient: 'from-teal-500 to-cyan-500',
      status: getHealthStatus(systemHealth.diskUsage, { good: 60, warning: 80, danger: 90 }),
    },
    {
      icon: AlertCircle,
      label: 'Error Rate',
      value: systemHealth.errorRate,
      display: `${systemHealth.errorRate}%`,
      max: 5,
      gradient: 'from-green-500 to-emerald-500',
      status: getHealthStatus(systemHealth.errorRate, { good: 0.5, warning: 1, danger: 2 }),
    },
  ]

  return (
    <div className="min-h-screen w-full bg-darkest flex flex-col md:flex-row relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col bg-elevated border-r border-border h-screen sticky top-0 p-4 z-30">
        <div className="flex items-center space-x-2 mb-8 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center animate-float">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white">NeoAdmin</span>
        </div>

        <nav className="space-y-1 flex-1">
          <Link to="/admin" className="flex items-center space-x-3 px-4 py-3 bg-accent-purple/10 text-accent-purple rounded-xl font-medium transition-all hover:scale-105">
            <Activity size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/admin/users" className="flex items-center space-x-3 px-4 py-3 text-secondary hover:text-white hover:bg-white/5 rounded-xl transition-all hover:scale-105">
            <Users size={20} />
            <span>Users</span>
          </Link>
          <Link to="/transactions" className="flex items-center space-x-3 px-4 py-3 text-secondary hover:text-white hover:bg-white/5 rounded-xl transition-all hover:scale-105">
            <DollarSign size={20} />
            <span>Transactions</span>
          </Link>
          <Link to="/settings" className="flex items-center space-x-3 px-4 py-3 text-secondary hover:text-white hover:bg-white/5 rounded-xl transition-all hover:scale-105">
            <Settings size={20} />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="mt-auto pt-4 border-t border-white/5">
          <div className="bg-success/10 rounded-lg p-3 border border-success/20">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              <span className="text-xs font-medium text-success">All Systems Operational</span>
            </div>
            <p className="text-[10px] text-secondary">Uptime: {metrics.uptime}%</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-slide-down">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
              <Sparkles size={24} className="text-accent-purple animate-pulse" />
              System Overview
            </h1>
            <div className="flex items-center gap-3">
              <p className="text-secondary text-sm">Real-time system performance and metrics</p>
              {liveMode && (
                <Badge variant="success" size="sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse mr-1"></div>
                  LIVE
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Live Mode Toggle */}
            <button
              onClick={() => {
                setLiveMode(!liveMode)
                toast.info(liveMode ? 'Live mode disabled' : 'Live mode enabled!')
              }}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all hover:scale-105",
                liveMode
                  ? "bg-success/10 border-success/30 text-success"
                  : "bg-elevated border-border text-secondary"
              )}
            >
              <div className={cn("w-2 h-2 rounded-full", liveMode ? "bg-success animate-pulse" : "bg-secondary")}></div>
              Live
            </button>

            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-elevated border border-border rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-accent-purple transition-all hover:bg-white/5"
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>

            <button
              onClick={handleRefresh}
              className={cn(
                "p-2 rounded-xl bg-elevated hover:bg-white/5 border border-border transition-all hover:scale-110",
                isRefreshing && "animate-spin"
              )}
            >
              <RefreshCw size={18} className="text-secondary" />
            </button>

            <div className="relative group">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Download size={16} />}
                onClick={() => handleExportReport('PDF')}
              >
                Export
              </Button>
            </div>

            <button className="relative p-2 rounded-xl bg-elevated hover:bg-white/5 border border-border transition-all hover:scale-110">
              <Bell size={20} className="text-secondary" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full text-[10px] text-white flex items-center justify-center font-bold animate-pulse">
                  {notifications}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            {
              label: 'Total Users',
              value: Math.floor(displayMetrics.totalUsers).toLocaleString(),
              growth: `+${metrics.userGrowth}%`,
              trend: 'up',
              icon: Users,
              gradient: 'from-blue-500 to-cyan-500',
              subtext: `+${metrics.newUsersToday} today`,
            },
            {
              label: 'Volume',
              value: `$${(displayMetrics.systemVolume / 1000000).toFixed(1)}M`,
              growth: `+${metrics.volumeGrowth}%`,
              trend: 'up',
              icon: DollarSign,
              gradient: 'from-purple-500 to-pink-500',
              subtext: 'This period',
            },
            {
              label: 'Revenue',
              value: `$${(displayMetrics.revenue / 1000).toFixed(0)}K`,
              growth: `+${metrics.revenueGrowth}%`,
              trend: 'up',
              icon: TrendingUp,
              gradient: 'from-green-500 to-emerald-500',
              subtext: 'Net revenue',
            },
            {
              label: 'Sessions',
              value: Math.floor(displayMetrics.activeSessions).toLocaleString(),
              growth: 'Live',
              trend: 'live',
              icon: Activity,
              gradient: 'from-indigo-500 to-purple-500',
              subtext: 'Active now',
            },
            {
              label: 'Pending',
              value: Math.floor(displayMetrics.pendingApprovals),
              growth: 'Review',
              trend: 'warning',
              icon: Clock,
              gradient: 'from-orange-500 to-yellow-500',
              subtext: 'Approvals',
            },
            {
              label: 'Success Rate',
              value: `${displayMetrics.successRate.toFixed(1)}%`,
              growth: 'Excellent',
              trend: 'success',
              icon: CheckCircle,
              gradient: 'from-teal-500 to-cyan-500',
              subtext: `${metrics.failedTx} failed`,
            },
          ].map((metric, index) => (
            <Card
              key={index}
              className="p-4 hover:scale-105 transition-all duration-300 cursor-pointer group relative overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity", metric.gradient)}></div>
              <div className="relative">
                <div className={cn("p-2 rounded-xl bg-gradient-to-br w-fit mb-3 group-hover:scale-110 transition-all", metric.gradient)}>
                  <metric.icon size={16} className="text-white" />
                </div>
                <p className="text-xs text-secondary mb-1">{metric.label}</p>
                <p className="text-xl font-bold text-white mb-1">{metric.value}</p>
                <div className="flex items-center gap-1">
                  {metric.trend === 'up' && <TrendingUp size={10} className="text-success" />}
                  {metric.trend === 'live' && <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></div>}
                  <span className={cn(
                    "text-xs font-medium",
                    metric.trend === 'up' ? 'text-success' :
                    metric.trend === 'warning' ? 'text-warning' :
                    metric.trend === 'success' ? 'text-success' :
                    'text-secondary'
                  )}>{metric.growth}</span>
                </div>
                <p className="text-xs text-muted mt-1">{metric.subtext}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Transaction Volume Chart */}
          <Card className="lg:col-span-2 p-6 animate-slide-up" style={{ animationDelay: '500ms' }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <BarChart3 size={20} className="text-accent-purple" />
                Transaction Volume
              </h3>
              <div className="flex items-center gap-2">
                {['Daily', 'Weekly', 'Monthly'].map((period) => (
                  <button
                    key={period}
                    onClick={() => setChartPeriod(period.toLowerCase())}
                    className={cn(
                      "text-xs px-3 py-1.5 rounded-lg transition-all hover:scale-105",
                      chartPeriod === period.toLowerCase()
                        ? "bg-accent-purple text-white"
                        : "text-secondary hover:text-white hover:bg-white/5"
                    )}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              {[
                { label: 'Total Tx', value: '48,392', change: '+12.3%', up: true },
                { label: 'Avg Amount', value: '$284', change: '+5.1%', up: true },
                { label: 'Failed', value: '23', change: '-18.2%', up: false },
              ].map((stat, i) => (
                <div key={i} className="p-3 bg-elevated/50 rounded-xl">
                  <p className="text-xs text-secondary mb-1">{stat.label}</p>
                  <p className="text-sm font-bold text-white mb-1">{stat.value}</p>
                  <div className="flex items-center gap-1">
                    {stat.up ? <TrendingUp size={10} className="text-success" /> : <TrendingDown size={10} className="text-error" />}
                    <span className={cn("text-xs", stat.up ? 'text-success' : 'text-error')}>{stat.change}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ width: '100%', height: '250px' }}>
              <CashFlowChart />
            </div>
          </Card>

          {/* System Health */}
          <Card className="p-6 animate-slide-up" style={{ animationDelay: '600ms' }}>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Server size={20} className="text-accent-blue" />
              System Health
            </h3>

            {/* Overall Status */}
            <div className="p-3 bg-success/10 border border-success/20 rounded-xl mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                <span className="text-xs font-medium text-success">All Systems Operational</span>
              </div>
              <p className="text-xs text-secondary mt-1">Uptime: {metrics.uptime}% this month</p>
            </div>

            <div className="space-y-4">
              {healthMetrics.map((metric, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <metric.icon size={13} className="text-secondary" />
                      <span className="text-secondary text-xs">{metric.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium text-xs">{metric.display}</span>
                      <span className={cn("text-[10px] font-medium", metric.status.color)}>{metric.status.label}</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={cn("h-full transition-all duration-700 rounded-full bg-gradient-to-r", metric.gradient)}
                      style={{ width: `${Math.min((metric.value / metric.max) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Top Countries */}
          <Card className="p-6 animate-slide-up" style={{ animationDelay: '700ms' }}>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Globe size={20} className="text-accent-purple" />
              Top Countries
            </h3>
            <div className="space-y-3">
              {topCountries.map((country, i) => (
                <div key={i} className="flex items-center gap-3 group">
                  <span className="text-xl">{country.flag}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white text-xs font-medium truncate">{country.country}</span>
                      <span className="text-secondary text-xs">{country.percentage}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent-purple to-accent-blue rounded-full transition-all duration-700"
                        style={{ width: `${country.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="text-xs text-secondary">{country.users.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Revenue by Category */}
          <Card className="p-6 animate-slide-up" style={{ animationDelay: '750ms' }}>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <PieChart size={20} className="text-accent-blue" />
              Revenue Split
            </h3>
            <div className="space-y-3">
              {revenueCategories.map((cat, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-white font-medium">{cat.name}</span>
                    <span className="text-secondary">{formatCurrency(cat.amount)}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all duration-700 bg-gradient-to-r", cat.color)}
                      style={{ width: `${cat.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted mt-0.5">{cat.percentage}% of total</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6 animate-slide-up" style={{ animationDelay: '800ms' }}>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Zap size={20} className="text-accent-purple" />
              Quick Actions
            </h3>
            <div className="space-y-2">
              {[
                { icon: Download, label: 'Export PDF Report', color: 'from-blue-500 to-cyan-500', action: () => handleExportReport('PDF') },
                { icon: Download, label: 'Export CSV Data', color: 'from-green-500 to-emerald-500', action: () => handleExportReport('CSV') },
                { icon: Users, label: 'Manage Users', color: 'from-purple-500 to-pink-500', action: () => toast.info('Opening User Management...') },
                { icon: Shield, label: 'Security Audit', color: 'from-orange-500 to-yellow-500', action: () => toast.info('Running security audit...') },
                { icon: RefreshCw, label: 'Clear Cache', color: 'from-teal-500 to-cyan-500', action: () => toast.success('Cache cleared!') },
                { icon: Bell, label: 'Send Broadcast', color: 'from-red-500 to-pink-500', action: () => toast.info('Opening broadcast...') },
              ].map((action, i) => (
                <button
                  key={i}
                  onClick={action.action}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all hover:scale-[1.02] group"
                >
                  <div className={cn("p-2 rounded-lg bg-gradient-to-br group-hover:scale-110 transition-all", action.color)}>
                    <action.icon size={14} className="text-white" />
                  </div>
                  <span className="text-sm text-white font-medium">{action.label}</span>
                  <ChevronRight size={14} className="text-secondary ml-auto group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Activity Feed */}
        <Card className="p-6 animate-slide-up" style={{ animationDelay: '900ms' }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity size={20} className="text-accent-purple" />
              Recent System Activity
            </h3>
            <div className="flex items-center gap-3">
              <Badge variant="neutral" size="sm">
                {activities.length} events
              </Badge>
              <button
                className="text-xs text-accent-blue hover:text-accent-purple transition-colors flex items-center gap-1 group"
                onClick={() => toast.info('Opening full activity log...')}
              >
                View all
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {activities.map((activity, index) => (
              <div
                key={activity.id}
                className="flex items-start space-x-3 p-3 hover:bg-white/5 rounded-xl transition-all cursor-pointer group animate-fade-in hover:scale-[1.01]"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className={cn(
                  "p-2 rounded-lg transition-all group-hover:scale-110 flex-shrink-0",
                  activity.type === 'warning' ? 'bg-warning/10' :
                  activity.type === 'success' ? 'bg-success/10' :
                  activity.type === 'info' ? 'bg-accent-blue/10' :
                  'bg-white/5'
                )}>
                  <activity.icon size={16} className={cn(
                    activity.type === 'warning' ? 'text-warning' :
                    activity.type === 'success' ? 'text-success' :
                    activity.type === 'info' ? 'text-accent-blue' :
                    'text-secondary'
                  )} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium group-hover:text-accent-purple transition-colors">
                    {activity.message}
                  </p>
                  <p className="text-xs text-secondary mt-0.5">{activity.details}</p>
                  <p className="text-xs text-muted mt-0.5 flex items-center gap-1">
                    <Clock size={10} />
                    {activity.time}
                  </p>
                </div>
                <Badge variant={
                  activity.type === 'warning' ? 'warning' :
                  activity.type === 'success' ? 'success' :
                  'neutral'
                } size="sm">
                  {activity.type}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </main>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-slide-down { animation: slide-down 0.6s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
        .delay-1000 { animation-delay: 1s; }
      `}</style>
    </div>
  )
}