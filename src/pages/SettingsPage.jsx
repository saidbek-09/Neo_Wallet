import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft,
  User,
  Bell,
  Shield,
  Lock,
  Globe,
  Moon,
  Sun,
  Smartphone,
  CreditCard,
  Eye,
  EyeOff,
  Mail,
  Phone,
  Camera,
  Edit,
  Trash2,
  LogOut,
  ChevronRight,
  Check,
  X,
  AlertCircle,
  Download,
  Upload,
  Key,
  Fingerprint,
  Languages,
  DollarSign,
  Settings as SettingsIcon,
  HelpCircle,
  FileText,
  MessageSquare,
  Share2,
  Zap,
  Sparkles,
  RefreshCw,
  Activity,
  Star,
  Award,
  Info,
  Palette,
  Clock,
} from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Avatar from '../components/ui/Avatar.jsx'
import BottomNav from '../components/navigation/BottomNav.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatDate } from '../utils/formatters.js'
import { cn } from '../lib/utils.js'

// Toggle Component
const Toggle = ({ value, onChange }) => (
  <button
    onClick={(e) => {
      e.stopPropagation()
      onChange()
    }}
    className={cn(
      "relative w-12 h-6 rounded-full transition-all duration-300 hover:scale-105",
      value ? "bg-accent-purple" : "bg-white/10"
    )}
  >
    <div className={cn(
      "absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 shadow-md",
      value ? "right-1" : "left-1"
    )}></div>
  </button>
)

export default function SettingsPage() {
  const navigate = useNavigate()
  const toast = useToast()

  const [profile, setProfile] = useState({
    fullName: 'Alex Morgan',
    email: 'alex@neowallet.com',
    phone: '+1 (555) 123-4567',
    username: '@alexmorgan',
    bio: 'Finance enthusiast & NeoWallet user',
    joinDate: '2024-01-15',
    level: 'Gold',
    verified: true,
  })

  const [settings, setSettings] = useState({
    theme: 'dark',
    language: 'en',
    currency: 'USD',
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false,
    transactionAlerts: true,
    marketingEmails: false,
    biometricAuth: true,
    twoFactorAuth: false,
    autoLock: '5',
    sessionTimeout: '30',
    activityTracking: true,
    dataCollection: true,
    shareAnalytics: false,
    compactMode: false,
    soundEffects: true,
    hapticFeedback: true,
  })

  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [showDeleteAccount, setShowDeleteAccount] = useState(false)
  const [showExportData, setShowExportData] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [activeSection, setActiveSection] = useState(null)

  const [editForm, setEditForm] = useState({ ...profile })
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  })

  const [isSaving, setIsSaving] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
    toast.success(`Setting updated!`)
  }

  const changeSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    toast.success(`Preference saved!`)
  }

  const saveProfile = () => {
    setIsSaving(true)
    setTimeout(() => {
      setProfile(editForm)
      setIsSaving(false)
      setShowEditProfile(false)
      toast.success('Profile updated successfully!')
    }, 1000)
  }

  const changePassword = () => {
    if (!passwordForm.currentPassword) {
      toast.error('Please enter current password!')
      return
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('Passwords do not match!')
      return
    }
    if (passwordForm.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters!')
      return
    }

    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      setShowChangePassword(false)
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
      toast.success('Password changed successfully!')
    }, 1000)
  }

  const exportData = () => {
    setIsExporting(true)
    setTimeout(() => {
      setIsExporting(false)
      setShowExportData(false)
      toast.success('Data exported! Check your email.')
    }, 2000)
  }

  const handleLogout = () => {
    toast.info('Logging out...')
    setTimeout(() => navigate('/login'), 1000)
    setShowLogoutConfirm(false)
  }

  const deleteAccount = () => {
    if (deleteConfirmText !== 'DELETE') {
      toast.error('Please type DELETE to confirm')
      return
    }
    toast.error('Account deleted. Redirecting...')
    setTimeout(() => navigate('/login'), 2000)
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

  // Password strength
  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, label: '', color: '' }
    let score = 0
    if (password.length >= 8) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++

    if (score <= 1) return { strength: 25, label: 'Weak', color: 'bg-error' }
    if (score === 2) return { strength: 50, label: 'Fair', color: 'bg-warning' }
    if (score === 3) return { strength: 75, label: 'Good', color: 'bg-accent-blue' }
    return { strength: 100, label: 'Strong', color: 'bg-success' }
  }

  const passwordStrength = getPasswordStrength(passwordForm.newPassword)

  const settingsSections = [
    {
      id: 'profile',
      title: 'Profile',
      icon: User,
      color: 'from-blue-500 to-cyan-500',
      items: [
        {
          icon: User,
          label: 'Personal Information',
          description: 'Update your personal details',
          action: () => setShowEditProfile(true),
        },
        {
          icon: Lock,
          label: 'Change Password',
          description: 'Update your account password',
          action: () => setShowChangePassword(true),
        },
        {
          icon: Key,
          label: 'Two-Factor Authentication',
          description: settings.twoFactorAuth ? 'Enabled - Extra security active' : 'Disabled - Enable for extra security',
          toggle: true,
          value: settings.twoFactorAuth,
          onChange: () => toggleSetting('twoFactorAuth'),
        },
      ],
    },
    {
      id: 'appearance',
      title: 'Appearance',
      icon: Palette,
      color: 'from-purple-500 to-pink-500',
      items: [
        {
          icon: Moon,
          label: 'Theme',
          description: 'Switch between dark and light mode',
          select: true,
          options: [
            { value: 'dark', label: '🌙 Dark Mode' },
            { value: 'light', label: '☀️ Light Mode' },
            { value: 'system', label: '💻 System Default' },
          ],
          value: settings.theme,
          onChange: (value) => changeSetting('theme', value),
        },
        {
          icon: Languages,
          label: 'Language',
          description: 'Select your preferred language',
          select: true,
          options: [
            { value: 'en', label: '🇺🇸 English' },
            { value: 'ru', label: '🇷🇺 Русский' },
            { value: 'uz', label: '🇺🇿 O\'zbek' },
            { value: 'de', label: '🇩🇪 Deutsch' },
          ],
          value: settings.language,
          onChange: (value) => changeSetting('language', value),
        },
        {
          icon: DollarSign,
          label: 'Currency',
          description: 'Default currency for display',
          select: true,
          options: [
            { value: 'USD', label: '$ USD - US Dollar' },
            { value: 'EUR', label: '€ EUR - Euro' },
            { value: 'GBP', label: '£ GBP - British Pound' },
            { value: 'UZS', label: "so'm UZS - Uzbek Sum" },
          ],
          value: settings.currency,
          onChange: (value) => changeSetting('currency', value),
        },
        {
          icon: SettingsIcon,
          label: 'Compact Mode',
          description: 'Show more content in less space',
          toggle: true,
          value: settings.compactMode,
          onChange: () => toggleSetting('compactMode'),
        },
      ],
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: Bell,
      color: 'from-green-500 to-emerald-500',
      items: [
        {
          icon: Smartphone,
          label: 'Push Notifications',
          description: 'Receive push notifications on device',
          toggle: true,
          value: settings.pushNotifications,
          onChange: () => toggleSetting('pushNotifications'),
        },
        {
          icon: Mail,
          label: 'Email Notifications',
          description: 'Receive email updates',
          toggle: true,
          value: settings.emailNotifications,
          onChange: () => toggleSetting('emailNotifications'),
        },
        {
          icon: Phone,
          label: 'SMS Notifications',
          description: 'Receive SMS alerts',
          toggle: true,
          value: settings.smsNotifications,
          onChange: () => toggleSetting('smsNotifications'),
        },
        {
          icon: Bell,
          label: 'Transaction Alerts',
          description: 'Get notified of all transactions',
          toggle: true,
          value: settings.transactionAlerts,
          onChange: () => toggleSetting('transactionAlerts'),
        },
        {
          icon: Zap,
          label: 'Sound Effects',
          description: 'Play sounds for notifications',
          toggle: true,
          value: settings.soundEffects,
          onChange: () => toggleSetting('soundEffects'),
        },
        {
          icon: Activity,
          label: 'Haptic Feedback',
          description: 'Vibrate for interactions',
          toggle: true,
          value: settings.hapticFeedback,
          onChange: () => toggleSetting('hapticFeedback'),
        },
        {
          icon: MessageSquare,
          label: 'Marketing Emails',
          description: 'Receive promotional content',
          toggle: true,
          value: settings.marketingEmails,
          onChange: () => toggleSetting('marketingEmails'),
        },
      ],
    },
    {
      id: 'security',
      title: 'Security & Privacy',
      icon: Shield,
      color: 'from-orange-500 to-yellow-500',
      items: [
        {
          icon: Fingerprint,
          label: 'Biometric Authentication',
          description: 'Use fingerprint or Face ID',
          toggle: true,
          value: settings.biometricAuth,
          onChange: () => toggleSetting('biometricAuth'),
        },
        {
          icon: Clock,
          label: 'Auto-Lock',
          description: 'Lock app after inactivity',
          select: true,
          options: [
            { value: '1', label: '⏱ 1 minute' },
            { value: '5', label: '⏱ 5 minutes' },
            { value: '15', label: '⏱ 15 minutes' },
            { value: '30', label: '⏱ 30 minutes' },
            { value: 'never', label: '∞ Never' },
          ],
          value: settings.autoLock,
          onChange: (value) => changeSetting('autoLock', value),
        },
        {
          icon: Eye,
          label: 'Activity Tracking',
          description: 'Track app usage and behavior',
          toggle: true,
          value: settings.activityTracking,
          onChange: () => toggleSetting('activityTracking'),
        },
        {
          icon: Share2,
          label: 'Share Analytics',
          description: 'Help improve the app anonymously',
          toggle: true,
          value: settings.shareAnalytics,
          onChange: () => toggleSetting('shareAnalytics'),
        },
      ],
    },
    {
      id: 'data',
      title: 'Data & Storage',
      icon: FileText,
      color: 'from-indigo-500 to-purple-500',
      items: [
        {
          icon: Download,
          label: 'Export Data',
          description: 'Download all your account data',
          action: () => setShowExportData(true),
        },
        {
          icon: Trash2,
          label: 'Clear Cache',
          description: 'Free up storage space (24 MB)',
          action: () => toast.success('Cache cleared! Freed 24 MB'),
        },
        {
          icon: RefreshCw,
          label: 'Sync Data',
          description: 'Manually sync your account data',
          action: () => toast.info('Syncing data...'),
        },
      ],
    },
    {
      id: 'support',
      title: 'Help & Support',
      icon: HelpCircle,
      color: 'from-teal-500 to-cyan-500',
      items: [
        {
          icon: HelpCircle,
          label: 'Help Center',
          description: 'Browse FAQs and guides',
          action: () => toast.info('Opening Help Center...'),
        },
        {
          icon: MessageSquare,
          label: 'Contact Support',
          description: 'Chat with our support team',
          action: () => toast.info('Opening live chat...'),
        },
        {
          icon: Star,
          label: 'Rate the App',
          description: 'Share your experience',
          action: () => toast.success('Thanks for your feedback! ⭐'),
        },
        {
          icon: FileText,
          label: 'Terms & Conditions',
          description: 'Read our terms of service',
          action: () => toast.info('Opening Terms...'),
        },
        {
          icon: Info,
          label: 'Privacy Policy',
          description: 'Read our privacy policy',
          action: () => toast.info('Opening Privacy Policy...'),
        },
      ],
    },
    {
      id: 'account',
      title: 'Account',
      icon: SettingsIcon,
      color: 'from-red-500 to-pink-500',
      items: [
        {
          icon: LogOut,
          label: 'Logout',
          description: 'Sign out of your account',
          action: () => setShowLogoutConfirm(true),
          danger: false,
          highlight: true,
        },
        {
          icon: Trash2,
          label: 'Delete Account',
          description: 'Permanently delete your account and data',
          action: () => setShowDeleteAccount(true),
          danger: true,
        },
      ],
    },
  ]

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
                <Sparkles size={20} className="text-accent-purple animate-pulse" />
                Settings
              </h1>
              <p className="text-xs text-secondary">Manage your preferences</p>
            </div>
          </div>
          <Badge variant="success" size="sm">
            <Check size={10} className="mr-1" />
            Verified
          </Badge>
        </div>
      </header>

      <main className="px-4 py-6 max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Profile Card */}
        <Link to="/profile">
          <Card className="p-5 hover:bg-elevated/50 transition-all hover:scale-[1.01] cursor-pointer animate-slide-up group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/5 to-accent-blue/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-blue p-0.5">
                  <div className="w-full h-full rounded-2xl bg-darkest flex items-center justify-center">
                    <span className="text-2xl font-bold bg-gradient-to-br from-accent-purple to-accent-blue bg-clip-text text-transparent">
                      {profile.fullName.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    toast.info('Upload avatar coming soon!')
                  }}
                  className="absolute -bottom-1 -right-1 p-1.5 bg-accent-purple rounded-lg border-2 border-darkest hover:bg-accent-purple/80 transition-all hover:scale-110"
                >
                  <Camera size={12} className="text-white" />
                </button>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold text-white">{profile.fullName}</h2>
                  {profile.verified && (
                    <div className="w-5 h-5 bg-accent-blue rounded-full flex items-center justify-center">
                      <Check size={12} className="text-white" />
                    </div>
                  )}
                </div>
                <p className="text-sm text-secondary mb-2 truncate">{profile.email}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="success" size="sm">
                    <Check size={10} className="mr-1" />
                    Verified
                  </Badge>
                  <div className={cn("flex items-center gap-1 px-2 py-0.5 rounded-lg bg-gradient-to-br text-xs font-medium", getLevelColor(profile.level))}>
                    <Award size={12} className="text-white" />
                    <span className="text-white">{profile.level}</span>
                  </div>
                  <Badge variant="neutral" size="sm">
                    <Clock size={10} className="mr-1" />
                    Since {new Date(profile.joinDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </Badge>
                </div>
              </div>

              <ChevronRight size={20} className="text-secondary group-hover:text-white group-hover:translate-x-1 transition-all" />
            </div>
          </Card>
        </Link>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
          {[
            { label: '2FA', value: settings.twoFactorAuth ? 'ON' : 'OFF', icon: Shield, color: settings.twoFactorAuth ? 'text-success' : 'text-error' },
            { label: 'Notifications', value: settings.pushNotifications ? 'ON' : 'OFF', icon: Bell, color: settings.pushNotifications ? 'text-success' : 'text-error' },
            { label: 'Biometric', value: settings.biometricAuth ? 'ON' : 'OFF', icon: Fingerprint, color: settings.biometricAuth ? 'text-success' : 'text-error' },
          ].map((stat, i) => (
            <Card key={i} className="p-3 text-center hover:scale-105 transition-all">
              <stat.icon size={20} className={cn("mx-auto mb-2", stat.color)} />
              <p className={cn("text-sm font-bold mb-1", stat.color)}>{stat.value}</p>
              <p className="text-xs text-secondary">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Settings Sections */}
        {settingsSections.map((section, index) => (
          <div key={index} className="space-y-3 animate-slide-up" style={{ animationDelay: `${(index + 2) * 100}ms` }}>
            <div className="flex items-center gap-2 px-2">
              <div className={cn("p-1.5 rounded-lg bg-gradient-to-br", section.color)}>
                <section.icon size={14} className="text-white" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wide">
                {section.title}
              </h3>
            </div>

            <Card className="divide-y divide-white/5 overflow-hidden">
              {section.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={cn(
                    "p-4 transition-all group",
                    item.action && "cursor-pointer hover:bg-elevated/50",
                    item.danger && "hover:bg-error/5",
                    item.highlight && "hover:bg-warning/5"
                  )}
                  onClick={item.action}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-2.5 rounded-xl transition-all group-hover:scale-110",
                      item.danger
                        ? "bg-error/10 text-error"
                        : item.highlight
                          ? "bg-warning/10 text-warning"
                          : "bg-accent-purple/10 text-accent-purple"
                    )}>
                      <item.icon size={20} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        "text-sm font-medium mb-0.5",
                        item.danger ? "text-error" : item.highlight ? "text-warning" : "text-white"
                      )}>
                        {item.label}
                      </p>
                      <p className="text-xs text-secondary truncate">{item.description}</p>
                    </div>

                    {item.toggle ? (
                      <Toggle value={item.value} onChange={item.onChange} />
                    ) : item.select ? (
                      <select
                        value={item.value}
                        onChange={(e) => {
                          e.stopPropagation()
                          item.onChange(e.target.value)
                        }}
                        className="bg-elevated border border-border rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-accent-purple transition-all hover:bg-white/5 max-w-[150px]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {item.options.map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : item.action ? (
                      <ChevronRight size={20} className="text-secondary group-hover:text-white group-hover:translate-x-1 transition-all" />
                    ) : null}
                  </div>
                </div>
              ))}
            </Card>
          </div>
        ))}

        {/* App Info */}
        <Card className="p-4 animate-slide-up">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
                <Zap size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">NeoWallet</p>
                <p className="text-xs text-secondary">Version 1.0.0</p>
              </div>
            </div>
            <Badge variant="success" size="sm">
              <Check size={10} className="mr-1" />
              Up to date
            </Badge>
          </div>
          <div className="h-px bg-white/5 mb-3"></div>
          <div className="flex justify-between text-xs text-muted">
            <span>Build: 2024.02.13</span>
            <span>© 2024 NeoWallet</span>
          </div>
        </Card>
      </main>

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-6 space-y-6 animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Edit Profile</h2>
              <button onClick={() => setShowEditProfile(false)} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                <X size={20} className="text-secondary" />
              </button>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-blue p-0.5">
                  <div className="w-full h-full rounded-2xl bg-darkest flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">
                      {editForm.fullName.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>
                <button className="absolute -bottom-1 -right-1 p-2 bg-accent-purple rounded-xl border-2 border-darkest hover:scale-110 transition-all">
                  <Camera size={14} className="text-white" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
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
                leftIcon={<span className="text-secondary text-sm">@</span>}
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
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setShowEditProfile(false)}>
                Cancel
              </Button>
              <Button fullWidth onClick={saveProfile} leftIcon={<Check size={18} />}>
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Change Password Modal */}
      {showChangePassword && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-6 space-y-6 animate-scale-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Change Password</h2>
              <button onClick={() => setShowChangePassword(false)} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                <X size={20} className="text-secondary" />
              </button>
            </div>

            <div className="space-y-4">
              <Input
                label="Current Password"
                type={showPasswords.current ? 'text' : 'password'}
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                leftIcon={<Lock size={18} />}
                rightIcon={
                  <button type="button" onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })} className="text-secondary hover:text-white transition-colors">
                    {showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />
              <Input
                label="New Password"
                type={showPasswords.new ? 'text' : 'password'}
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                leftIcon={<Lock size={18} />}
                rightIcon={
                  <button type="button" onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })} className="text-secondary hover:text-white transition-colors">
                    {showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {/* Password Strength */}
              {passwordForm.newPassword && (
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-secondary">Password Strength</span>
                    <span className={cn(
                      "font-medium",
                      passwordStrength.label === 'Strong' ? 'text-success' :
                      passwordStrength.label === 'Good' ? 'text-accent-blue' :
                      passwordStrength.label === 'Fair' ? 'text-warning' : 'text-error'
                    )}>{passwordStrength.label}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all duration-500", passwordStrength.color)}
                      style={{ width: `${passwordStrength.strength}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <Input
                label="Confirm New Password"
                type={showPasswords.confirm ? 'text' : 'password'}
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                leftIcon={<Lock size={18} />}
                rightIcon={
                  <button type="button" onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })} className="text-secondary hover:text-white transition-colors">
                    {showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {/* Match indicator */}
              {passwordForm.confirmPassword && (
                <div className={cn("flex items-center gap-2 text-xs", passwordForm.newPassword === passwordForm.confirmPassword ? 'text-success' : 'text-error')}>
                  {passwordForm.newPassword === passwordForm.confirmPassword
                    ? <><Check size={12} /> Passwords match</>
                    : <><X size={12} /> Passwords do not match</>
                  }
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setShowChangePassword(false)}>
                Cancel
              </Button>
              <Button fullWidth onClick={changePassword} leftIcon={<Check size={18} />}>
                {isSaving ? 'Changing...' : 'Change Password'}
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Export Data Modal */}
      {showExportData && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-6 space-y-6 animate-scale-in text-center">
            <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto">
              <Download size={32} className="text-accent-blue" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Export Your Data</h2>
              <p className="text-sm text-secondary">Download all your account data as a JSON file.</p>
            </div>
            <div className="space-y-2 text-left p-4 bg-elevated/50 rounded-xl">
              {['Transaction history', 'Profile information', 'Settings & preferences', 'Card details'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-success flex-shrink-0" />
                  <span className="text-white">{item}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setShowExportData(false)}>Cancel</Button>
              <Button fullWidth onClick={exportData} leftIcon={<Download size={18} />}>
                {isExporting ? 'Exporting...' : 'Export Data'}
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Logout Confirm Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-sm p-6 space-y-6 animate-scale-in text-center">
            <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto">
              <LogOut size={32} className="text-warning" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Logout?</h2>
              <p className="text-sm text-secondary">Are you sure you want to sign out of your account?</p>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setShowLogoutConfirm(false)}>Cancel</Button>
              <Button fullWidth onClick={handleLogout} className="bg-warning hover:bg-warning/80 text-black" leftIcon={<LogOut size={18} />}>
                Logout
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Delete Account Modal */}
      {showDeleteAccount && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-6 space-y-6 animate-scale-in">
            <div className="text-center">
              <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle size={32} className="text-error" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Delete Account</h2>
              <p className="text-sm text-secondary">This action is permanent and cannot be undone.</p>
            </div>

            <div className="space-y-2 p-4 bg-error/5 border border-error/20 rounded-xl">
              {['All transactions will be deleted', 'Your balance will be lost', 'Cards will be deactivated', 'Cannot be recovered'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <X size={16} className="text-error flex-shrink-0" />
                  <span className="text-white">{item}</span>
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs text-secondary mb-2">Type <span className="text-error font-bold">DELETE</span> to confirm</p>
              <Input
                placeholder="Type DELETE to confirm"
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                className={cn(deleteConfirmText === 'DELETE' && 'border-error')}
              />
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => { setShowDeleteAccount(false); setDeleteConfirmText('') }}>Cancel</Button>
              <Button
                fullWidth
                onClick={deleteAccount}
                className="bg-error hover:bg-error/80"
                leftIcon={<Trash2 size={18} />}
                disabled={deleteConfirmText !== 'DELETE'}
              >
                Delete Account
              </Button>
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
      `}</style>
    </div>
  )
}

