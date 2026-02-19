import React, { useState } from 'react'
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
  MoreVertical,
  Check,
  X,
  Lock,
  Unlock,
  Trash2,
  Edit,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Eye,
  ChevronLeft,
  ChevronRight,
  UserPlus,
  Star,
  Award,
  TrendingUp,
  User,
  Sparkles,
  AlertCircle,
  CheckCircle,
  Clock,
} from 'lucide-react'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Avatar from '../components/ui/Avatar.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatCurrency, formatDate, getRelativeTime } from '../utils/formatters.js'
import { cn } from '../lib/utils.js'

export default function AdminUsersPage() {
  const toast = useToast()

  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Alex Morgan',
      email: 'alex@neowallet.com',
      username: '@alexmorgan',
      phone: '+1 (555) 123-4567',
      balance: 24500,
      role: 'admin',
      status: 'active',
      verified: true,
      level: 'Diamond',
      joinDate: new Date('2023-01-15'),
      lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000),
      transactions: 1250,
      country: 'United States',
      avatar: null,
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      username: '@sarahj',
      phone: '+1 (555) 234-5678',
      balance: 15750,
      role: 'user',
      status: 'active',
      verified: true,
      level: 'Platinum',
      joinDate: new Date('2023-03-22'),
      lastActive: new Date(Date.now() - 5 * 60 * 60 * 1000),
      transactions: 892,
      country: 'United Kingdom',
      avatar: null,
    },
    {
      id: 3,
      name: 'Michael Chen',
      email: 'mchen@example.com',
      username: '@mchen',
      phone: '+86 138 0013 8000',
      balance: 8920,
      role: 'user',
      status: 'active',
      verified: true,
      level: 'Gold',
      joinDate: new Date('2023-06-10'),
      lastActive: new Date(Date.now() - 24 * 60 * 60 * 1000),
      transactions: 456,
      country: 'China',
      avatar: null,
    },
    {
      id: 4,
      name: 'Emma Wilson',
      email: 'emma.w@mail.com',
      username: '@emmaw',
      phone: '+44 7700 900000',
      balance: 12340,
      role: 'user',
      status: 'active',
      verified: false,
      level: 'Silver',
      joinDate: new Date('2023-08-05'),
      lastActive: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      transactions: 234,
      country: 'United Kingdom',
      avatar: null,
    },
    {
      id: 5,
      name: 'David Kumar',
      email: 'dkumar@test.com',
      username: '@davidk',
      phone: '+91 98765 43210',
      balance: 5670,
      role: 'user',
      status: 'blocked',
      verified: true,
      level: 'Bronze',
      joinDate: new Date('2023-09-18'),
      lastActive: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      transactions: 123,
      country: 'India',
      avatar: null,
    },
    {
      id: 6,
      name: 'Sophie Martinez',
      email: 'sophie.m@email.com',
      username: '@sophiem',
      phone: '+34 600 123 456',
      balance: 18900,
      role: 'user',
      status: 'active',
      verified: true,
      level: 'Platinum',
      joinDate: new Date('2023-04-12'),
      lastActive: new Date(Date.now() - 1 * 60 * 60 * 1000),
      transactions: 678,
      country: 'Spain',
      avatar: null,
    },
    {
      id: 7,
      name: 'James Brown',
      email: 'james.b@example.com',
      username: '@jamesb',
      phone: '+61 412 345 678',
      balance: 9450,
      role: 'user',
      status: 'active',
      verified: true,
      level: 'Gold',
      joinDate: new Date('2023-07-20'),
      lastActive: new Date(Date.now() - 12 * 60 * 60 * 1000),
      transactions: 345,
      country: 'Australia',
      avatar: null,
    },
    {
      id: 8,
      name: 'Lisa Anderson',
      email: 'lisa.a@mail.com',
      username: '@lisaa',
      phone: '+1 (555) 345-6789',
      balance: 3250,
      role: 'user',
      status: 'active',
      verified: false,
      level: 'Bronze',
      joinDate: new Date('2023-11-01'),
      lastActive: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      transactions: 89,
      country: 'United States',
      avatar: null,
    },
  ])

  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterRole, setFilterRole] = useState('all')
  const [sortBy, setSortBy] = useState('joinDate')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedUsers, setSelectedUsers] = useState([])
  const [showUserDetails, setShowUserDetails] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)
  const [showAddUser, setShowAddUser] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const [newUserForm, setNewUserForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'user',
  })

  const usersPerPage = 10

  // Stats
  const totalUsers = users.length
  const activeUsers = users.filter(u => u.status === 'active').length
  const blockedUsers = users.filter(u => u.status === 'blocked').length
  const verifiedUsers = users.filter(u => u.verified).length
  const totalBalance = users.reduce((acc, u) => acc + u.balance, 0)

  // Filter users
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = 
      filterStatus === 'all' ? true : user.status === filterStatus

    const matchesRole = 
      filterRole === 'all' ? true : user.role === filterRole

    return matchesSearch && matchesStatus && matchesRole
  })

  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'balance':
        return b.balance - a.balance
      case 'transactions':
        return b.transactions - a.transactions
      case 'joinDate':
      default:
        return b.joinDate - a.joinDate
    }
  })

  // Pagination
  const totalPages = Math.ceil(sortedUsers.length / usersPerPage)
  const paginatedUsers = sortedUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  )

  // Actions
  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
      toast.success('Users refreshed!')
    }, 1000)
  }

  const handleAddUser = () => {
    // Validation
    if (!newUserForm.name || !newUserForm.email || !newUserForm.phone) {
      toast.error('Please fill in all required fields!')
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(newUserForm.email)) {
      toast.error('Please enter a valid email address!')
      return
    }

    // Create new user
    const newUser = {
      id: users.length + 1,
      name: newUserForm.name,
      email: newUserForm.email,
      username: '@' + newUserForm.email.split('@')[0],
      phone: newUserForm.phone,
      balance: 0,
      role: newUserForm.role,
      status: 'active',
      verified: true,
      level: 'Bronze',
      joinDate: new Date(),
      lastActive: new Date(),
      transactions: 0,
      country: 'United States',
      avatar: null,
    }

    // Add to users array
    setUsers([newUser, ...users])

    // Reset form
    setNewUserForm({
      name: '',
      email: '',
      phone: '',
      role: 'user',
    })

    // Close modal
    setShowAddUser(false)

    // Show success toast
    toast.success(`User ${newUser.name} added successfully! 🎉`)
  }

  const toggleUserStatus = (userId) => {
    setUsers(users.map(u => 
      u.id === userId 
        ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' }
        : u
    ))
    const user = users.find(u => u.id === userId)
    toast.success(`User ${user.status === 'active' ? 'blocked' : 'unblocked'}!`)
  }

  const deleteUser = (userId) => {
    setUsers(users.filter(u => u.id !== userId))
    setShowDeleteConfirm(null)
    toast.success('User deleted successfully!')
  }

  const toggleSelectUser = (userId) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const selectAllUsers = () => {
    if (selectedUsers.length === paginatedUsers.length) {
      setSelectedUsers([])
    } else {
      setSelectedUsers(paginatedUsers.map(u => u.id))
    }
  }

  const bulkBlockUsers = () => {
    setUsers(users.map(u =>
      selectedUsers.includes(u.id) ? { ...u, status: 'blocked' } : u
    ))
    toast.success(`${selectedUsers.length} users blocked!`)
    setSelectedUsers([])
  }

  const bulkDeleteUsers = () => {
    setUsers(users.filter(u => !selectedUsers.includes(u.id)))
    toast.success(`${selectedUsers.length} users deleted!`)
    setSelectedUsers([])
  }

  const getLevelColor = (level) => {
    switch (level) {
      case 'Diamond': return 'from-cyan-500 to-blue-500'
      case 'Platinum': return 'from-purple-500 to-pink-500'
      case 'Gold': return 'from-yellow-500 to-orange-500'
      case 'Silver': return 'from-gray-400 to-gray-500'
      default: return 'from-orange-700 to-yellow-700'
    }
  }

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
          <Link to="/admin" className="flex items-center space-x-3 px-4 py-3 text-secondary hover:text-white hover:bg-white/5 rounded-xl transition-all hover:scale-105">
            <Activity size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/admin/users" className="flex items-center space-x-3 px-4 py-3 bg-accent-purple/10 text-accent-purple rounded-xl font-medium transition-all hover:scale-105">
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
              <span className="text-xs font-medium text-success">System Online</span>
            </div>
            <p className="text-[10px] text-secondary">99.9% uptime</p>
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
              User Management
            </h1>
            <p className="text-secondary text-sm">
              {totalUsers} total users • {activeUsers} active • {verifiedUsers} verified
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              className={cn(
                "p-2 rounded-xl bg-elevated hover:bg-white/5 border border-border transition-all hover:scale-110",
                isRefreshing && "animate-spin"
              )}
            >
              <RefreshCw size={18} className="text-secondary" />
            </button>

            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Download size={16} />}
              onClick={() => toast.info('Exporting users...')}
            >
              Export
            </Button>

            <Button
              size="sm"
              onClick={() => setShowAddUser(true)}
              leftIcon={<UserPlus size={16} />}
              className="bg-gradient-to-r from-accent-purple to-accent-blue"
            >
              Add User
            </Button>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: 'Total Users',
              value: totalUsers,
              change: '+12%',
              icon: Users,
              color: 'from-blue-500 to-cyan-500',
              subtext: `${users.filter(u => u.joinDate > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length} this month`,
            },
            {
              label: 'Active',
              value: activeUsers,
              change: '+8%',
              icon: CheckCircle,
              color: 'from-green-500 to-emerald-500',
              subtext: `${verifiedUsers} verified`,
            },
            {
              label: 'Blocked',
              value: blockedUsers,
              change: '-3%',
              icon: Lock,
              color: 'from-red-500 to-pink-500',
              subtext: 'Security alerts',
            },
            {
              label: 'Total Balance',
              value: formatCurrency(totalBalance),
              change: '+15%',
              icon: DollarSign,
              color: 'from-purple-500 to-pink-500',
              subtext: 'All accounts',
            },
          ].map((stat, index) => (
            <Card
              key={index}
              className="p-4 hover:scale-105 transition-all duration-300 cursor-pointer group relative overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity", stat.color)}></div>
              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  <div className={cn("p-2 rounded-xl bg-gradient-to-br", stat.color)}>
                    <stat.icon size={18} className="text-white" />
                  </div>
                  <Badge variant="success" size="sm">{stat.change}</Badge>
                </div>
                <p className="text-xs text-secondary mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-xs text-muted">{stat.subtext}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-4 mb-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search size={18} />}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-elevated border border-border rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-accent-purple transition-all"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="blocked">Blocked</option>
            </select>

            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="bg-elevated border border-border rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-accent-purple transition-all"
            >
              <option value="all">All Roles</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-elevated border border-border rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-accent-purple transition-all"
            >
              <option value="joinDate">Sort by Join Date</option>
              <option value="name">Sort by Name</option>
              <option value="balance">Sort by Balance</option>
              <option value="transactions">Sort by Transactions</option>
            </select>
          </div>
        </Card>

        {/* Bulk Actions */}
        {selectedUsers.length > 0 && (
          <Card className="p-4 bg-accent-purple/10 border-accent-purple/20 mb-6 animate-scale-in">
            <div className="flex items-center justify-between">
              <p className="text-sm text-white">
                <span className="font-bold">{selectedUsers.length}</span> user{selectedUsers.length !== 1 ? 's' : ''} selected
              </p>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSelectedUsers([])}
                  leftIcon={<X size={16} />}
                >
                  Clear
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={bulkBlockUsers}
                  leftIcon={<Lock size={16} />}
                  className="hover:bg-error/20 hover:text-error"
                >
                  Block Selected
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={bulkDeleteUsers}
                  leftIcon={<Trash2 size={16} />}
                  className="hover:bg-error/20 hover:text-error"
                >
                  Delete Selected
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Users Table */}
        <Card className="overflow-hidden animate-slide-up" style={{ animationDelay: '500ms' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left p-4">
                    <input
                      type="checkbox"
                      checked={selectedUsers.length === paginatedUsers.length && paginatedUsers.length > 0}
                      onChange={selectAllUsers}
                      className="w-4 h-4 rounded border-border bg-elevated text-accent-purple focus:ring-accent-purple"
                    />
                  </th>
                  <th className="text-left p-4 text-xs font-medium text-secondary uppercase tracking-wider">User</th>
                  <th className="text-left p-4 text-xs font-medium text-secondary uppercase tracking-wider">Level</th>
                  <th className="text-left p-4 text-xs font-medium text-secondary uppercase tracking-wider">Balance</th>
                  <th className="text-left p-4 text-xs font-medium text-secondary uppercase tracking-wider">Status</th>
                  <th className="text-left p-4 text-xs font-medium text-secondary uppercase tracking-wider">Last Active</th>
                  <th className="text-left p-4 text-xs font-medium text-secondary uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    className="border-b border-white/5 hover:bg-white/5 transition-all cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                    onClick={() => setShowUserDetails(user)}
                  >
                    <td className="p-4" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedUsers.includes(user.id)}
                        onChange={() => toggleSelectUser(user.id)}
                        className="w-4 h-4 rounded border-border bg-elevated text-accent-purple focus:ring-accent-purple"
                      />
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white font-bold">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          {user.verified && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-accent-blue rounded-full border-2 border-darkest flex items-center justify-center">
                              <Check size={10} className="text-white" />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white flex items-center gap-2">
                            {user.name}
                            {user.role === 'admin' && (
                              <Badge variant="warning" size="sm">Admin</Badge>
                            )}
                          </p>
                          <p className="text-xs text-secondary">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className={cn("inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-gradient-to-br text-white text-xs font-medium", getLevelColor(user.level))}>
                        <Award size={12} />
                        {user.level}
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-bold text-white">{formatCurrency(user.balance)}</p>
                      <p className="text-xs text-secondary">{user.transactions} transactions</p>
                    </td>
                    <td className="p-4">
                      <Badge variant={user.status === 'active' ? 'success' : 'error'} size="sm">
                        {user.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-white">{getRelativeTime(user.lastActive)}</p>
                    </td>
                    <td className="p-4" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleUserStatus(user.id)}
                          className={cn(
                            "p-2 rounded-lg transition-all hover:scale-110",
                            user.status === 'active' 
                              ? "hover:bg-error/10 text-error" 
                              : "hover:bg-success/10 text-success"
                          )}
                          title={user.status === 'active' ? 'Block user' : 'Unblock user'}
                        >
                          {user.status === 'active' ? <Lock size={16} /> : <Unlock size={16} />}
                        </button>
                        <button
                          onClick={() => setShowDeleteConfirm(user.id)}
                          className="p-2 rounded-lg hover:bg-error/10 text-error transition-all hover:scale-110"
                          title="Delete user"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t border-white/5">
            <p className="text-sm text-secondary">
              Showing {((currentPage - 1) * usersPerPage) + 1} to {Math.min(currentPage * usersPerPage, sortedUsers.length)} of {sortedUsers.length} users
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-110"
              >
                <ChevronLeft size={18} className="text-secondary" />
              </button>

              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum
                if (totalPages <= 5) {
                  pageNum = i + 1
                } else if (currentPage <= 3) {
                  pageNum = i + 1
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i
                } else {
                  pageNum = currentPage - 2 + i
                }

                return (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(pageNum)}
                    className={cn(
                      "w-8 h-8 rounded-lg text-sm font-medium transition-all hover:scale-110",
                      currentPage === pageNum
                        ? "bg-accent-purple text-white"
                        : "text-secondary hover:bg-white/5"
                    )}
                  >
                    {pageNum}
                  </button>
                )
              })}

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-110"
              >
                <ChevronRight size={18} className="text-secondary" />
              </button>
            </div>
          </div>
        </Card>
      </main>

      {/* User Details Modal */}
      {showUserDetails && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setShowUserDetails(null)}>
          <Card className="w-full max-w-2xl p-6 space-y-6 animate-scale-in max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">User Details</h2>
              <button onClick={() => setShowUserDetails(null)} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                <X size={20} className="text-secondary" />
              </button>
            </div>

            {/* User Header */}
            <div className="flex items-center gap-4 p-4 bg-elevated rounded-xl">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white text-2xl font-bold">
                  {showUserDetails.name.split(' ').map(n => n[0]).join('')}
                </div>
                {showUserDetails.verified && (
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent-blue rounded-full border-2 border-darkest flex items-center justify-center">
                    <Check size={14} className="text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-white">{showUserDetails.name}</h3>
                  <Badge variant={showUserDetails.status === 'active' ? 'success' : 'error'} size="sm">
                    {showUserDetails.status}
                  </Badge>
                  {showUserDetails.role === 'admin' && (
                    <Badge variant="warning" size="sm">Admin</Badge>
                  )}
                  <div className={cn("px-2 py-0.5 rounded-lg bg-gradient-to-br text-white text-xs font-medium", getLevelColor(showUserDetails.level))}>
                    {showUserDetails.level}
                  </div>
                </div>
                <p className="text-sm text-secondary">{showUserDetails.email}</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Balance', value: formatCurrency(showUserDetails.balance), icon: DollarSign },
                { label: 'Transactions', value: showUserDetails.transactions, icon: Activity },
                { label: 'Member For', value: Math.floor((new Date() - showUserDetails.joinDate) / (1000 * 60 * 60 * 24)) + ' days', icon: Calendar },
                { label: 'Country', value: showUserDetails.country, icon: MapPin },
              ].map((stat, i) => (
                <div key={i} className="p-3 bg-elevated rounded-xl text-center">
                  <stat.icon size={20} className="text-accent-purple mx-auto mb-2" />
                  <p className="text-lg font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-xs text-secondary">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-bold text-white mb-3">Personal Information</h4>
                <div className="space-y-3">
                  {[
                    { icon: Mail, label: 'Email', value: showUserDetails.email },
                    { icon: Phone, label: 'Phone', value: showUserDetails.phone },
                    { icon: MapPin, label: 'Country', value: showUserDetails.country },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 bg-elevated/50 rounded-lg">
                      <item.icon size={16} className="text-secondary" />
                      <div>
                        <p className="text-xs text-secondary">{item.label}</p>
                        <p className="text-sm text-white font-medium">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-3">Activity</h4>
                <div className="space-y-3">
                  {[
                    { icon: Calendar, label: 'Joined', value: formatDate(showUserDetails.joinDate, 'long') },
                    { icon: Clock, label: 'Last Active', value: getRelativeTime(showUserDetails.lastActive) },
                    { icon: CheckCircle, label: 'Verified', value: showUserDetails.verified ? 'Yes' : 'No' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 bg-elevated/50 rounded-lg">
                      <item.icon size={16} className="text-secondary" />
                      <div>
                        <p className="text-xs text-secondary">{item.label}</p>
                        <p className="text-sm text-white font-medium">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                leftIcon={<Mail size={18} />}
                onClick={() => toast.info('Opening email client...')}
              >
                Send Email
              </Button>
              <Button
                variant="secondary"
                fullWidth
                leftIcon={<Edit size={18} />}
                onClick={() => toast.info('Edit functionality coming soon!')}
              >
                Edit User
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => toggleUserStatus(showUserDetails.id)}
                leftIcon={showUserDetails.status === 'active' ? <Lock size={18} /> : <Unlock size={18} />}
                className={showUserDetails.status === 'active' ? 'hover:bg-error/10 hover:text-error' : 'hover:bg-success/10 hover:text-success'}
              >
                {showUserDetails.status === 'active' ? 'Block User' : 'Unblock User'}
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUser && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-6 space-y-6 animate-scale-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Add New User</h2>
              <button
                onClick={() => setShowAddUser(false)}
                className="p-2 hover:bg-white/5 rounded-xl transition-colors"
              >
                <X size={20} className="text-secondary" />
              </button>
            </div>

            <div className="space-y-4">
              <Input
                label="Full Name"
                placeholder="John Doe"
                value={newUserForm.name}
                onChange={(e) => setNewUserForm({ ...newUserForm, name: e.target.value })}
                leftIcon={<User size={18} />}
              />
              <Input
                label="Email"
                type="email"
                placeholder="john@example.com"
                value={newUserForm.email}
                onChange={(e) => setNewUserForm({ ...newUserForm, email: e.target.value })}
                leftIcon={<Mail size={18} />}
              />
              <Input
                label="Phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={newUserForm.phone}
                onChange={(e) => setNewUserForm({ ...newUserForm, phone: e.target.value })}
                leftIcon={<Phone size={18} />}
              />

              <div>
                <label className="text-sm font-medium text-white mb-2 block">Role</label>
                <select
                  value={newUserForm.role}
                  onChange={(e) => setNewUserForm({ ...newUserForm, role: e.target.value })}
                  className="w-full bg-elevated border border-border rounded-xl px-4 py-3 text-white outline-none focus:border-accent-purple transition-all"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowAddUser(false)}
              >
                Cancel
              </Button>
              <Button
                fullWidth
                onClick={handleAddUser}
                leftIcon={<UserPlus size={18} />}
              >
                Add User
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-sm p-6 space-y-6 animate-scale-in text-center">
            <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle size={32} className="text-error" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Delete User?</h2>
              <p className="text-sm text-secondary">This action cannot be undone. User data will be permanently deleted.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setShowDeleteConfirm(null)}>
                Cancel
              </Button>
              <Button
                fullWidth
                onClick={() => deleteUser(showDeleteConfirm)}
                className="bg-error hover:bg-error/80"
                leftIcon={<Trash2 size={18} />}
              >
                Delete
              </Button>
            </div>
          </Card>
        </div>
      )}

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
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-slide-down { animation: slide-down 0.6s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
        .delay-1000 { animation-delay: 1s; }
      `}</style>
    </div>
  )
}