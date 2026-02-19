import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Camera,
  Edit,
  Share2,
  QrCode,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Globe,
  User,
  Shield,
  Activity,
  TrendingUp,
  CreditCard,
  Download,
  Lock,
  Key,
  Smartphone,
  Check,
  X,
  Copy,
  ExternalLink,
  Settings,
  Award,
  Target,
  Zap,
  Star,
  Trophy,
  Crown,
  Sparkles,
  ChevronRight,
  AlertCircle,
  CheckCircle,
} from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Avatar from '../components/ui/Avatar.jsx'
import BottomNav from '../components/navigation/BottomNav.jsx'
import { cn } from '../lib/utils.js'

export default function ProfilePage() {
  const navigate = useNavigate()
  
  // Tabs
  const [activeTab, setActiveTab] = useState('overview')
  
  // Modals
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showQRCode, setShowQRCode] = useState(false)
  const [showShareProfile, setShowShareProfile] = useState(false)
  
  // User data
  const [profile, setProfile] = useState({
    fullName: 'Alex Morgan',
    username: 'alexmorgan',
    email: 'alex@neowallet.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1995-06-15',
    website: 'alexmorgan.dev',
    address: '123 Finance St, NYC, USA',
    bio: 'Digital nomad | Finance enthusiast | Tech lover',
    joinDate: '2023-12-15',
    verified: true,
  })

  // Edit form
  const [editForm, setEditForm] = useState({ ...profile })
  const [isSaving, setIsSaving] = useState(false)
  const [uploadingAvatar, setUploadingAvatar] = useState(false)

  // Stats with animation
  const [stats, setStats] = useState({
    totalTransactions: 342,
    totalReceived: 24562,
    totalSpent: 15230.50,
    activeDays: 156,
  })

  // Animated counters
  const [displayStats, setDisplayStats] = useState({ ...stats })

  React.useEffect(() => {
    const duration = 2000
    const steps = 60
    const interval = duration / steps

    const timer = setInterval(() => {
      setDisplayStats(prev => {
        const newStats = {}
        Object.keys(stats).forEach(key => {
          const target = stats[key]
          const current = prev[key] || 0
          const increment = (target - current) / 10
          newStats[key] = current + increment
          if (Math.abs(target - newStats[key]) < 1) {
            newStats[key] = target
          }
        })
        return newStats
      })
    }, interval / 10)

    return () => clearInterval(timer)
  }, [stats])

  // Recent activities
  const recentActivities = [
    {
      id: 1,
      type: 'income',
      description: 'Received payment from Client',
      amount: 1250.00,
      date: '2 hours ago',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 2,
      type: 'expense',
      description: 'Netflix Subscription',
      amount: -15.99,
      date: 'Yesterday',
      icon: CreditCard,
      color: 'from-red-500 to-pink-500',
    },
    {
      id: 3,
      type: 'transfer',
      description: 'Transferred to Savings',
      amount: -500.00,
      date: '2 days ago',
      icon: Activity,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 4,
      type: 'income',
      description: 'Freelance Project',
      amount: 2500.00,
      date: '3 days ago',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
    },
  ]

  // Security status
  const securityItems = [
    {
      icon: Shield,
      label: 'Two-Factor Authentication',
      status: 'Enabled',
      statusColor: 'success',
      description: 'Extra layer of security',
    },
    {
      icon: Smartphone,
      label: 'Biometric Login',
      status: 'Enabled',
      statusColor: 'success',
      description: 'Face ID / Fingerprint',
    },
    {
      icon: Lock,
      label: 'Last Password Change',
      status: '30 days ago',
      statusColor: 'warning',
      description: 'Consider updating',
    },
    {
      icon: Key,
      label: 'Active Sessions',
      status: '3 devices',
      statusColor: 'info',
      description: 'Manage your sessions',
    },
  ]

  // Achievements
  const achievements = [
    {
      icon: Crown,
      title: 'Early Adopter',
      description: 'Joined in first month',
      unlocked: true,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Target,
      title: 'Savings Goal',
      description: 'Reached $10k savings',
      unlocked: true,
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Zap,
      title: 'Speed Demon',
      description: '100 instant transfers',
      unlocked: true,
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Star,
      title: 'VIP Member',
      description: 'Premium subscriber',
      unlocked: false,
      color: 'from-blue-500 to-cyan-500',
    },
  ]

  // Quick actions in overview
  const quickActions = [
    {
      icon: CreditCard,
      label: 'Cards',
      description: '3 active',
      onClick: () => alert('Cards'),
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Activity,
      label: 'Activity',
      description: 'View all',
      onClick: () => navigate('/transactions'),
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Shield,
      label: 'Security',
      description: 'Manage',
      onClick: () => setActiveTab('security'),
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Download,
      label: 'Export Data',
      description: 'Download',
      onClick: () => alert('Export'),
      gradient: 'from-orange-500 to-yellow-500',
    },
  ]

  // Save profile
  const handleSaveProfile = () => {
    setIsSaving(true)
    setTimeout(() => {
      setProfile(editForm)
      setIsSaving(false)
      setShowEditProfile(false)
      alert('Profile updated successfully!')
    }, 1500)
  }

  // Upload avatar
  const handleUploadAvatar = () => {
    setUploadingAvatar(true)
    setTimeout(() => {
      setUploadingAvatar(false)
      alert('Avatar uploaded!')
    }, 1500)
  }

  // Copy to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  // Tabs config
  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'security', label: 'Security', icon: Shield },
  ]

  return (
    <div className="min-h-screen w-full bg-darkest pb-24 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Header with gradient background */}
      <div className="relative">
        <div className="h-48 bg-gradient-to-br from-accent-purple via-accent-blue to-accent-purple animate-gradient-shift relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
          
          {/* Header Actions */}
          <div className="relative z-10 flex items-center justify-between px-4 py-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all hover:scale-110"
            >
              <ArrowLeft size={20} className="text-white" />
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowQRCode(true)}
                className="p-2 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all hover:scale-110"
              >
                <QrCode size={20} className="text-white" />
              </button>
              <button
                onClick={() => setShowShareProfile(true)}
                className="p-2 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all hover:scale-110"
              >
                <Share2 size={20} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Profile Info (overlapping header) */}
        <div className="relative z-20 px-4 -mt-20">
          <Card className="p-6 backdrop-blur-xl bg-card/80 border-white/10">
            <div className="flex flex-col items-center text-center">
              {/* Avatar with upload */}
              <div className="relative group mb-4">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-blue p-1 shadow-2xl shadow-accent-purple/50 animate-float">
                  <div className="w-full h-full rounded-2xl bg-darkest flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">
                      {profile.fullName.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleUploadAvatar}
                  className="absolute bottom-0 right-0 p-2 bg-accent-purple rounded-xl border-2 border-card hover:bg-accent-purple/80 transition-all hover:scale-110 shadow-lg"
                >
                  {uploadingAvatar ? (
                    <RefreshCw size={16} className="text-white animate-spin" />
                  ) : (
                    <Camera size={16} className="text-white" />
                  )}
                </button>
              </div>

              {/* Name and Username */}
              <div className="mb-4">
                <div className="flex items-center gap-2 justify-center mb-1">
                  <h1 className="text-2xl font-bold text-white">{profile.fullName}</h1>
                  {profile.verified && (
                    <div className="p-1 bg-accent-blue/10 rounded-full">
                      <CheckCircle size={18} className="text-accent-blue" />
                    </div>
                  )}
                </div>
                <p className="text-secondary">@{profile.username}</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-4 gap-4 w-full max-w-md">
                {[
                  { label: 'Transactions', value: Math.floor(displayStats.totalTransactions) },
                  { label: 'Received', value: `$${(displayStats.totalReceived / 1000).toFixed(1)}k` },
                  { label: 'Spent', value: `$${(displayStats.totalSpent / 1000).toFixed(1)}k` },
                  { label: 'Active Days', value: Math.floor(displayStats.activeDays) },
                ].map((stat, index) => (
                  <div 
                    key={index}
                    className="text-center animate-scale-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <p className="text-xl font-bold text-white mb-1">{stat.value}</p>
                    <p className="text-xs text-secondary">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Edit Button */}
              <Button
                onClick={() => setShowEditProfile(true)}
                variant="secondary"
                className="mt-6 w-full max-w-xs"
                leftIcon={<Edit size={16} />}
              >
                Edit Profile
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <main className="px-4 py-6 max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all whitespace-nowrap hover:scale-105",
                activeTab === tab.id
                  ? "bg-accent-purple text-white shadow-lg shadow-accent-purple/30"
                  : "bg-elevated text-secondary hover:text-white hover:bg-white/5"
              )}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            {/* Personal Info */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <User size={20} className="text-accent-purple" />
                Personal Information
              </h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: profile.email },
                  { icon: Phone, label: 'Phone', value: profile.phone },
                  { icon: Calendar, label: 'Date of Birth', value: new Date(profile.dateOfBirth).toLocaleDateString() },
                  { icon: Globe, label: 'Website', value: profile.website },
                  { icon: MapPin, label: 'Address', value: profile.address },
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
                  >
                    <div className="p-2 bg-accent-purple/10 rounded-lg">
                      <item.icon size={16} className="text-accent-purple" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-secondary">{item.label}</p>
                      <p className="text-sm text-white truncate">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Bio */}
            {profile.bio && (
              <Card className="p-6">
                <h3 className="text-lg font-bold text-white mb-3">About</h3>
                <p className="text-secondary leading-relaxed">{profile.bio}</p>
              </Card>
            )}

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, index) => (
                <Card
                  key={index}
                  onClick={action.onClick}
                  className="p-4 hover:scale-105 transition-all cursor-pointer group relative overflow-hidden"
                >
                  <div className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity",
                    action.gradient
                  )}></div>
                  
                  <div className="relative">
                    <div className={cn(
                      "p-2.5 rounded-xl w-fit mb-3 bg-gradient-to-br",
                      action.gradient
                    )}>
                      <action.icon size={18} className="text-white" />
                    </div>
                    <p className="text-sm font-medium text-white mb-1">{action.label}</p>
                    <p className="text-xs text-secondary">{action.description}</p>
                  </div>
                  
                  <ChevronRight size={16} className="absolute top-4 right-4 text-secondary group-hover:text-accent-purple group-hover:translate-x-1 transition-all" />
                </Card>
              ))}
            </div>

            {/* Achievements */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Trophy size={20} className="text-accent-purple" />
                Achievements
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={cn(
                      "p-4 rounded-xl border transition-all",
                      achievement.unlocked
                        ? "border-white/10 hover:border-accent-purple/30 hover:scale-105 cursor-pointer"
                        : "border-white/5 opacity-40"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-lg w-fit mb-3",
                      achievement.unlocked 
                        ? `bg-gradient-to-br ${achievement.color}` 
                        : "bg-white/5"
                    )}>
                      <achievement.icon size={16} className="text-white" />
                    </div>
                    <p className="text-sm font-medium text-white mb-1">{achievement.title}</p>
                    <p className="text-xs text-secondary">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div className="space-y-4 animate-fade-in">
            <Card className="p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Activity size={20} className="text-accent-blue" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div
                    key={activity.id}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer group animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={cn(
                      "p-2.5 rounded-xl bg-gradient-to-br",
                      activity.color
                    )}>
                      <activity.icon size={16} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white group-hover:text-accent-purple transition-colors">
                        {activity.description}
                      </p>
                      <p className="text-xs text-secondary mt-1">{activity.date}</p>
                    </div>
                    <p className={cn(
                      "text-base font-bold",
                      activity.amount > 0 ? "text-success" : "text-white"
                    )}>
                      {activity.amount > 0 ? '+' : ''}${Math.abs(activity.amount).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="space-y-4 animate-fade-in">
            <Card className="p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Shield size={20} className="text-success" />
                Security Status
              </h3>
              <div className="space-y-3">
                {securityItems.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl border border-white/10 hover:border-accent-purple/30 transition-all cursor-pointer group animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-accent-purple/10 group-hover:bg-accent-purple/20 transition-colors">
                        <item.icon size={18} className="text-accent-purple" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white mb-1">{item.label}</p>
                        <p className="text-xs text-secondary">{item.description}</p>
                      </div>
                      <Badge variant={item.statusColor}>
                        {item.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Security Actions */}
            <div className="grid grid-cols-1 gap-3">
              <Button
                variant="secondary"
                fullWidth
                leftIcon={<Lock size={18} />}
                onClick={() => alert('Change password')}
              >
                Change Password
              </Button>
              <Button
                variant="secondary"
                fullWidth
                leftIcon={<Settings size={18} />}
                onClick={() => navigate('/settings')}
              >
                Security Settings
              </Button>
            </div>
          </div>
        )}
      </main>

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-2xl p-6 space-y-6 animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between sticky top-0 bg-card pb-4 border-b border-white/10">
              <h2 className="text-xl font-bold text-white">Edit Profile</h2>
              <button
                onClick={() => setShowEditProfile(false)}
                className="p-2 hover:bg-white/5 rounded-xl transition-colors"
              >
                <X size={20} className="text-secondary" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={editForm.fullName}
                onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                leftIcon={<User size={18} />}
              />
              <Input
                label="Username"
                value={editForm.username}
                onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                leftIcon={<User size={18} />}
              />
              <Input
                label="Email"
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                leftIcon={<Mail size={18} />}
              />
              <Input
                label="Phone"
                type="tel"
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                leftIcon={<Phone size={18} />}
              />
              <Input
                label="Date of Birth"
                type="date"
                value={editForm.dateOfBirth}
                onChange={(e) => setEditForm({ ...editForm, dateOfBirth: e.target.value })}
                leftIcon={<Calendar size={18} />}
              />
              <Input
                label="Website"
                value={editForm.website}
                onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                leftIcon={<Globe size={18} />}
              />
            </div>

            <Input
              label="Address"
              value={editForm.address}
              onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
              leftIcon={<MapPin size={18} />}
            />

            <div>
              <label className="text-sm font-medium text-white mb-2 block">Bio</label>
              <textarea
                value={editForm.bio}
                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                rows={3}
                className="w-full bg-elevated border border-border focus:border-accent-purple rounded-xl px-4 py-3 text-sm text-white outline-none resize-none transition-all"
              />
            </div>

            <div className="flex gap-3 sticky bottom-0 bg-card pt-4 border-t border-white/10">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowEditProfile(false)}
              >
                Cancel
              </Button>
              <Button
                fullWidth
                onClick={handleSaveProfile}
                loading={isSaving}
                leftIcon={<Check size={18} />}
              >
                Save Changes
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRCode && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-sm p-6 space-y-6 animate-scale-in text-center">
            <button
              onClick={() => setShowQRCode(false)}
              className="absolute top-4 right-4 p-2 hover:bg-white/5 rounded-xl transition-colors"
            >
              <X size={20} className="text-secondary" />
            </button>

            <div>
              <h2 className="text-xl font-bold text-white mb-2">Receive Payment</h2>
              <p className="text-sm text-secondary">Scan QR code to receive money</p>
            </div>

            {/* QR Code Placeholder */}
            <div className="w-64 h-64 mx-auto bg-white rounded-2xl p-4 shadow-2xl">
              <div className="w-full h-full bg-gradient-to-br from-accent-purple to-accent-blue rounded-xl flex items-center justify-center">
                <QrCode size={120} className="text-white" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-elevated rounded-xl">
                <p className="text-xs text-secondary mb-1">Your Payment ID</p>
                <p className="text-sm font-mono text-white">@{profile.username}</p>
              </div>

              <Button
                fullWidth
                variant="secondary"
                leftIcon={<Download size={18} />}
              >
                Download QR Code
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Share Profile Modal */}
      {showShareProfile && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-6 space-y-6 animate-scale-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Share Profile</h2>
              <button
                onClick={() => setShowShareProfile(false)}
                className="p-2 hover:bg-white/5 rounded-xl transition-colors"
              >
                <X size={20} className="text-secondary" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Profile Link */}
              <div>
                <label className="text-xs text-secondary mb-2 block">Profile Link</label>
                <div className="flex gap-2">
                  <Input
                    value={`neowallet.com/${profile.username}`}
                    readOnly
                    className="flex-1"
                  />
                  <Button
                    variant="secondary"
                    onClick={() => copyToClipboard(`neowallet.com/${profile.username}`)}
                    leftIcon={<Copy size={16} />}
                  >
                    Copy
                  </Button>
                </div>
              </div>

              {/* Share Options */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Share2, label: 'Share', gradient: 'from-blue-500 to-cyan-500' },
                  { icon: QrCode, label: 'QR Code', gradient: 'from-purple-500 to-pink-500' },
                  { icon: Mail, label: 'Email', gradient: 'from-green-500 to-emerald-500' },
                ].map((option, index) => (
                  <button
                    key={index}
                    onClick={() => alert(`Share via ${option.label}`)}
                    className={cn(
                      "p-4 rounded-xl border border-white/10 hover:border-accent-purple/30 transition-all hover:scale-105 group"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-lg w-fit mx-auto mb-2 bg-gradient-to-br",
                      option.gradient
                    )}>
                      <option.icon size={18} className="text-white" />
                    </div>
                    <p className="text-xs text-secondary group-hover:text-white transition-colors">
                      {option.label}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      <BottomNav />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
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
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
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
      `}</style>
    </div>
  )
}