import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Target,
  Plus,
  Trash2,
  Edit,
  Check,
  X,
  Sparkles,
  TrendingUp,
  Calendar,
  DollarSign,
  Trophy,
  Zap,
  AlertCircle,
  CheckCircle,
  Clock,
  Star,
  PiggyBank,
  Home,
  Car,
  Plane,
  Laptop,
  Shield,
  Gift,
  Heart,
  BookOpen,
} from 'lucide-react'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import BottomNav from '../components/navigation/BottomNav.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatCurrency } from '../utils/formatters.js'
import { cn } from '../lib/utils.js'

const GOAL_ICONS = [
  { icon: '✈️', label: 'Travel' },
  { icon: '🛡️', label: 'Emergency' },
  { icon: '💻', label: 'Tech' },
  { icon: '🏠', label: 'Home' },
  { icon: '🚗', label: 'Car' },
  { icon: '📚', label: 'Education' },
  { icon: '💍', label: 'Wedding' },
  { icon: '🏥', label: 'Health' },
  { icon: '🎮', label: 'Gaming' },
  { icon: '💰', label: 'Savings' },
  { icon: '🌟', label: 'Dream' },
  { icon: '🎯', label: 'Goal' },
]

const GOAL_COLORS = [
  'from-blue-500 to-cyan-500',
  'from-green-500 to-emerald-500',
  'from-purple-500 to-pink-500',
  'from-orange-500 to-yellow-500',
  'from-red-500 to-pink-500',
  'from-indigo-500 to-purple-500',
  'from-teal-500 to-cyan-500',
  'from-rose-500 to-red-500',
]

export default function GoalsPage() {
  const navigate = useNavigate()
  const toast = useToast()

  const [goals, setGoals] = useState([
    {
      id: 1,
      name: 'Vacation Fund',
      target: 5000,
      current: 3200,
      icon: '✈️',
      color: 'from-blue-500 to-cyan-500',
      deadline: '2024-06-01',
      description: 'Summer vacation to Europe',
      monthlyContribution: 400,
      priority: 'high',
    },
    {
      id: 2,
      name: 'Emergency Fund',
      target: 10000,
      current: 7500,
      icon: '🛡️',
      color: 'from-green-500 to-emerald-500',
      deadline: '2024-12-01',
      description: '6 months of expenses',
      monthlyContribution: 500,
      priority: 'high',
    },
    {
      id: 3,
      name: 'New Laptop',
      target: 2000,
      current: 800,
      icon: '💻',
      color: 'from-purple-500 to-pink-500',
      deadline: '2024-04-01',
      description: 'MacBook Pro for work',
      monthlyContribution: 300,
      priority: 'medium',
    },
    {
      id: 4,
      name: 'Dream Car',
      target: 25000,
      current: 5000,
      icon: '🚗',
      color: 'from-orange-500 to-yellow-500',
      deadline: '2025-12-01',
      description: 'Tesla Model 3',
      monthlyContribution: 800,
      priority: 'low',
    },
  ])

  const [showAddGoal, setShowAddGoal] = useState(false)
  const [showEditGoal, setShowEditGoal] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)
  const [showAddMoney, setShowAddMoney] = useState(null)
  const [addAmount, setAddAmount] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  const [newGoal, setNewGoal] = useState({
    name: '',
    target: '',
    current: '',
    icon: '🎯',
    color: 'from-blue-500 to-cyan-500',
    deadline: '',
    description: '',
    monthlyContribution: '',
    priority: 'medium',
  })

  // Stats
  const totalSaved = goals.reduce((acc, g) => acc + g.current, 0)
  const totalTarget = goals.reduce((acc, g) => acc + g.target, 0)
  const completedGoals = goals.filter(g => g.current >= g.target).length
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0

  const filteredGoals = goals.filter(goal => {
    if (activeTab === 'all') return true
    if (activeTab === 'completed') return goal.current >= goal.target
    if (activeTab === 'active') return goal.current < goal.target
    if (activeTab === 'high') return goal.priority === 'high'
    return true
  })

  const getDaysLeft = (deadline) => {
    const days = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24))
    return days
  }

  const getMonthsToComplete = (goal) => {
    const remaining = goal.target - goal.current
    if (goal.monthlyContribution <= 0) return '∞'
    return Math.ceil(remaining / goal.monthlyContribution)
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error'
      case 'medium': return 'warning'
      case 'low': return 'success'
      default: return 'neutral'
    }
  }

  const handleAddGoal = () => {
    if (!newGoal.name || !newGoal.target) {
      toast.error('Please fill in required fields!')
      return
    }

    const goal = {
      id: Date.now(),
      name: newGoal.name,
      target: parseFloat(newGoal.target),
      current: parseFloat(newGoal.current) || 0,
      icon: newGoal.icon,
      color: newGoal.color,
      deadline: newGoal.deadline,
      description: newGoal.description,
      monthlyContribution: parseFloat(newGoal.monthlyContribution) || 0,
      priority: newGoal.priority,
    }

    setGoals([...goals, goal])
    setShowAddGoal(false)
    setNewGoal({
      name: '', target: '', current: '', icon: '🎯',
      color: 'from-blue-500 to-cyan-500', deadline: '',
      description: '', monthlyContribution: '', priority: 'medium',
    })
    toast.success('Goal created successfully! 🎯')
  }

  const handleAddMoney = () => {
    const amount = parseFloat(addAmount)
    if (!amount || amount <= 0) {
      toast.error('Please enter a valid amount!')
      return
    }

    setGoals(goals.map(g =>
      g.id === showAddMoney.id
        ? { ...g, current: Math.min(g.current + amount, g.target) }
        : g
    ))

    const goal = goals.find(g => g.id === showAddMoney.id)
    const newAmount = Math.min(goal.current + amount, goal.target)

    if (newAmount >= goal.target) {
      toast.success(`🎉 Goal "${goal.name}" completed! Congratulations!`)
    } else {
      toast.success(`Added ${formatCurrency(amount)} to ${goal.name}!`)
    }

    setShowAddMoney(null)
    setAddAmount('')
  }

  const handleDeleteGoal = (id) => {
    setGoals(goals.filter(g => g.id !== id))
    setShowDeleteConfirm(null)
    toast.success('Goal deleted!')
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
                Savings Goals
              </h1>
              <p className="text-xs text-secondary">
                {goals.length} goals • {formatCurrency(totalSaved)} saved
              </p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={() => setShowAddGoal(true)}
            leftIcon={<Plus size={16} />}
            className="bg-gradient-to-r from-accent-purple to-accent-blue hover:shadow-lg hover:shadow-accent-purple/50"
          >
            New Goal
          </Button>
        </div>
      </header>

      <main className="px-4 py-6 max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Overall Progress Card */}
        <Card variant="gradient" className="p-6 relative overflow-hidden animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 via-accent-blue/20 to-success/20"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white/70 text-sm mb-1 flex items-center gap-2">
                  <Trophy size={16} className="text-warning" />
                  Overall Progress
                </p>
                <h2 className="text-4xl font-bold text-white">
                  {formatCurrency(totalSaved)}
                </h2>
                <p className="text-white/60 text-sm mt-1">of {formatCurrency(totalTarget)} total goal</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold text-white">
                  {Math.round(overallProgress)}%
                </div>
                <p className="text-white/60 text-xs mt-1">completed</p>
              </div>
            </div>

            <div className="h-3 bg-white/10 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-accent-purple to-accent-blue rounded-full transition-all duration-1000"
                style={{ width: `${overallProgress}%` }}
              ></div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Active Goals', value: goals.filter(g => g.current < g.target).length, icon: Target },
                { label: 'Completed', value: completedGoals, icon: CheckCircle },
                { label: 'Remaining', value: formatCurrency(totalTarget - totalSaved), icon: DollarSign },
              ].map((stat, i) => (
                <div key={i} className="text-center p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                  <stat.icon size={18} className="text-white mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide animate-slide-up" style={{ animationDelay: '100ms' }}>
          {[
            { value: 'all', label: 'All Goals' },
            { value: 'active', label: 'Active' },
            { value: 'completed', label: 'Completed' },
            { value: 'high', label: 'High Priority' },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap hover:scale-105",
                activeTab === tab.value
                  ? "bg-accent-purple text-white"
                  : "bg-elevated text-secondary hover:text-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Goals List */}
        <div className="space-y-4">
          {filteredGoals.map((goal, index) => {
            const progress = (goal.current / goal.target) * 100
            const isCompleted = goal.current >= goal.target
            const daysLeft = getDaysLeft(goal.deadline)
            const monthsLeft = getMonthsToComplete(goal)

            return (
              <Card
                key={goal.id}
                className={cn(
                  "p-5 hover:scale-[1.01] transition-all animate-slide-up relative overflow-hidden",
                  isCompleted && "border-success/30 bg-success/5"
                )}
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                {/* Completed ribbon */}
                {isCompleted && (
                  <div className="absolute top-3 right-3">
                    <Badge variant="success" size="sm">
                      <CheckCircle size={10} className="mr-1" />
                      Completed!
                    </Badge>
                  </div>
                )}

                <div className="flex items-start gap-4 mb-4">
                  {/* Icon */}
                  <div className={cn(
                    "w-14 h-14 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl flex-shrink-0",
                    goal.color
                  )}>
                    {goal.icon}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-base font-bold text-white">{goal.name}</h3>
                      {!isCompleted && (
                        <Badge variant={getPriorityColor(goal.priority)} size="sm">
                          {goal.priority}
                        </Badge>
                      )}
                    </div>
                    {goal.description && (
                      <p className="text-xs text-secondary mb-2 truncate">{goal.description}</p>
                    )}
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-xs text-muted flex items-center gap-1">
                        <DollarSign size={10} />
                        {formatCurrency(goal.current)} saved
                      </span>
                      {goal.deadline && (
                        <span className={cn(
                          "text-xs flex items-center gap-1",
                          daysLeft < 30 ? 'text-error' : daysLeft < 90 ? 'text-warning' : 'text-muted'
                        )}>
                          <Calendar size={10} />
                          {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-secondary">{formatCurrency(goal.current)} of {formatCurrency(goal.target)}</span>
                    <span className="font-bold text-white">{Math.min(Math.round(progress), 100)}%</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-700 bg-gradient-to-r",
                        isCompleted ? 'from-success to-emerald-500' : goal.color
                      )}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Stats Row */}
                {!isCompleted && (
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-2 bg-elevated/50 rounded-lg">
                      <p className="text-xs text-secondary mb-1">Monthly Contribution</p>
                      <p className="text-sm font-bold text-white">{formatCurrency(goal.monthlyContribution)}</p>
                    </div>
                    <div className="p-2 bg-elevated/50 rounded-lg">
                      <p className="text-xs text-secondary mb-1">Months to Complete</p>
                      <p className="text-sm font-bold text-white">{monthsLeft} months</p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  {!isCompleted && (
                    <Button
                      size="sm"
                      fullWidth
                      onClick={() => setShowAddMoney(goal)}
                      leftIcon={<Plus size={14} />}
                      className="bg-gradient-to-r from-accent-purple to-accent-blue"
                    >
                      Add Money
                    </Button>
                  )}
                  <button
                    onClick={() => setShowEditGoal(goal)}
                    className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition-all hover:scale-110"
                  >
                    <Edit size={16} className="text-secondary" />
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(goal.id)}
                    className="p-2 rounded-xl border border-error/20 hover:bg-error/10 transition-all hover:scale-110"
                  >
                    <Trash2 size={16} className="text-error" />
                  </button>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredGoals.length === 0 && (
          <Card className="p-12 text-center animate-scale-in">
            <Target size={48} className="text-secondary mx-auto mb-4" />
            <p className="text-white font-medium mb-2">No goals found</p>
            <p className="text-sm text-secondary mb-6">
              {activeTab === 'completed' ? 'No completed goals yet' : 'Start by creating your first savings goal!'}
            </p>
            <Button onClick={() => setShowAddGoal(true)} leftIcon={<Plus size={18} />}>
              Create Goal
            </Button>
          </Card>
        )}
      </main>

      {/* Add Money Modal */}
      {showAddMoney && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-sm p-6 space-y-6 animate-scale-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Add Money</h2>
              <button onClick={() => { setShowAddMoney(null); setAddAmount('') }} className="p-2 hover:bg-white/5 rounded-xl">
                <X size={20} className="text-secondary" />
              </button>
            </div>

            {/* Goal Preview */}
            <div className={cn("p-4 rounded-xl bg-gradient-to-br flex items-center gap-3", showAddMoney.color)}>
              <span className="text-3xl">{showAddMoney.icon}</span>
              <div>
                <p className="text-white font-bold">{showAddMoney.name}</p>
                <p className="text-white/70 text-sm">
                  {formatCurrency(showAddMoney.current)} / {formatCurrency(showAddMoney.target)}
                </p>
                <div className="h-1.5 bg-white/20 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full"
                    style={{ width: `${(showAddMoney.current / showAddMoney.target) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-white mb-2 block">Amount to Add</label>
              <Input
                type="number"
                placeholder="0.00"
                value={addAmount}
                onChange={(e) => setAddAmount(e.target.value)}
                leftIcon={<DollarSign size={18} />}
              />
            </div>

            {/* Quick Amounts */}
            <div>
              <p className="text-xs text-secondary mb-2">Quick amounts</p>
              <div className="grid grid-cols-4 gap-2">
                {[50, 100, 200, 500].map(amount => (
                  <button
                    key={amount}
                    onClick={() => setAddAmount(String(amount))}
                    className={cn(
                      "p-2 rounded-xl text-sm font-medium border transition-all hover:scale-105",
                      addAmount === String(amount)
                        ? "bg-accent-purple border-accent-purple text-white"
                        : "border-white/10 text-secondary hover:border-accent-purple/50"
                    )}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => { setShowAddMoney(null); setAddAmount('') }}>
                Cancel
              </Button>
              <Button fullWidth onClick={handleAddMoney} leftIcon={<Plus size={18} />}>
                Add Money
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Add Goal Modal */}
      {showAddGoal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-6 space-y-5 animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Create New Goal</h2>
              <button onClick={() => setShowAddGoal(false)} className="p-2 hover:bg-white/5 rounded-xl">
                <X size={20} className="text-secondary" />
              </button>
            </div>

            <div className="space-y-4">
              <Input
                label="Goal Name *"
                placeholder="e.g. Vacation Fund"
                value={newGoal.name}
                onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                leftIcon={<Target size={18} />}
              />

              <Input
                label="Target Amount *"
                type="number"
                placeholder="0.00"
                value={newGoal.target}
                onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                leftIcon={<DollarSign size={18} />}
              />

              <Input
                label="Current Savings"
                type="number"
                placeholder="0.00"
                value={newGoal.current}
                onChange={(e) => setNewGoal({ ...newGoal, current: e.target.value })}
                leftIcon={<DollarSign size={18} />}
              />

              <Input
                label="Monthly Contribution"
                type="number"
                placeholder="0.00"
                value={newGoal.monthlyContribution}
                onChange={(e) => setNewGoal({ ...newGoal, monthlyContribution: e.target.value })}
                leftIcon={<TrendingUp size={18} />}
              />

              <Input
                label="Target Date"
                type="date"
                value={newGoal.deadline}
                onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                leftIcon={<Calendar size={18} />}
              />

              <Input
                label="Description"
                placeholder="What is this goal for?"
                value={newGoal.description}
                onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
              />

              {/* Priority */}
              <div>
                <label className="text-sm font-medium text-white mb-2 block">Priority</label>
                <div className="grid grid-cols-3 gap-2">
                  {['high', 'medium', 'low'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setNewGoal({ ...newGoal, priority: p })}
                      className={cn(
                        "p-2 rounded-xl border text-sm font-medium capitalize transition-all hover:scale-105",
                        newGoal.priority === p
                          ? p === 'high' ? "bg-error/20 border-error text-error"
                          : p === 'medium' ? "bg-warning/20 border-warning text-warning"
                          : "bg-success/20 border-success text-success"
                          : "border-white/10 text-secondary"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Icon Picker */}
              <div>
                <label className="text-sm font-medium text-white mb-2 block">Icon</label>
                <div className="grid grid-cols-6 gap-2">
                  {GOAL_ICONS.map(({ icon }) => (
                    <button
                      key={icon}
                      onClick={() => setNewGoal({ ...newGoal, icon })}
                      className={cn(
                        "p-2 rounded-xl text-xl transition-all hover:scale-110",
                        newGoal.icon === icon ? "bg-accent-purple/20 ring-2 ring-accent-purple" : "hover:bg-white/5"
                      )}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Picker */}
              <div>
                <label className="text-sm font-medium text-white mb-2 block">Color</label>
                <div className="grid grid-cols-8 gap-2">
                  {GOAL_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setNewGoal({ ...newGoal, color })}
                      className={cn(
                        "h-8 rounded-lg bg-gradient-to-r transition-all hover:scale-110",
                        color,
                        newGoal.color === color && "ring-2 ring-white scale-110"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setShowAddGoal(false)}>
                Cancel
              </Button>
              <Button fullWidth onClick={handleAddGoal} leftIcon={<Plus size={18} />}>
                Create Goal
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
              <h2 className="text-xl font-bold text-white mb-2">Delete Goal?</h2>
              <p className="text-sm text-secondary">This action cannot be undone.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setShowDeleteConfirm(null)}>Cancel</Button>
              <Button fullWidth onClick={() => handleDeleteGoal(showDeleteConfirm)} className="bg-error hover:bg-error/80" leftIcon={<Trash2 size={18} />}>
                Delete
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
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  )
}