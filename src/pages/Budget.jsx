import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Plus,
  Trash2,
  Edit,
  X,
  Sparkles,
  DollarSign,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  ShoppingCart,
  Coffee,
  Car,
  Home,
  Zap,
  Heart,
  BookOpen,
  Plane,
  Music,
  Monitor,
  Utensils,
  ShoppingBag,
  Check,
} from 'lucide-react'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import BottomNav from '../components/navigation/BottomNav.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatCurrency } from '../utils/formatters.js'
import { cn } from '../lib/utils.js'

const CATEGORY_ICONS = [
  { icon: '🍔', label: 'Food' },
  { icon: '🛒', label: 'Shopping' },
  { icon: '🚗', label: 'Transport' },
  { icon: '🏠', label: 'Housing' },
  { icon: '⚡', label: 'Bills' },
  { icon: '💊', label: 'Health' },
  { icon: '📚', label: 'Education' },
  { icon: '✈️', label: 'Travel' },
  { icon: '🎮', label: 'Gaming' },
  { icon: '🎵', label: 'Music' },
  { icon: '☕', label: 'Coffee' },
  { icon: '💻', label: 'Tech' },
  { icon: '🐾', label: 'Pets' },
  { icon: '👗', label: 'Fashion' },
  { icon: '🏋️', label: 'Fitness' },
  { icon: '🎬', label: 'Entertainment' },
]

const BUDGET_COLORS = [
  'from-orange-500 to-yellow-500',
  'from-pink-500 to-rose-500',
  'from-blue-500 to-cyan-500',
  'from-green-500 to-emerald-500',
  'from-purple-500 to-pink-500',
  'from-red-500 to-orange-500',
  'from-teal-500 to-cyan-500',
  'from-indigo-500 to-purple-500',
]

export default function BudgetPage() {
  const navigate = useNavigate()
  const toast = useToast()

  const [activeTab, setActiveTab] = useState('overview')
  const [showAddCategory, setShowAddCategory] = useState(false)
  const [showEditCategory, setShowEditCategory] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)
  const [showAddExpense, setShowAddExpense] = useState(null)

  const [monthlyIncome, setMonthlyIncome] = useState(5000)
  const [showEditIncome, setShowEditIncome] = useState(false)
  const [tempIncome, setTempIncome] = useState('')

  const [categories, setCategories] = useState([
    {
      id: 1,
      name: 'Food & Dining',
      icon: '🍔',
      budget: 500,
      spent: 420,
      color: 'from-orange-500 to-yellow-500',
      expenses: [
        { id: 1, name: 'McDonald\'s', amount: 15.50, date: '2024-02-13' },
        { id: 2, name: 'Grocery Store', amount: 120.00, date: '2024-02-12' },
        { id: 3, name: 'Pizza Hut', amount: 32.00, date: '2024-02-11' },
      ],
    },
    {
      id: 2,
      name: 'Shopping',
      icon: '🛒',
      budget: 400,
      spent: 380,
      color: 'from-pink-500 to-rose-500',
      expenses: [
        { id: 1, name: 'Amazon', amount: 89.99, date: '2024-02-13' },
        { id: 2, name: 'Zara', amount: 145.00, date: '2024-02-10' },
      ],
    },
    {
      id: 3,
      name: 'Transportation',
      icon: '🚗',
      budget: 200,
      spent: 150,
      color: 'from-blue-500 to-cyan-500',
      expenses: [
        { id: 1, name: 'Uber', amount: 45.00, date: '2024-02-13' },
        { id: 2, name: 'Gas Station', amount: 60.00, date: '2024-02-11' },
      ],
    },
    {
      id: 4,
      name: 'Bills & Utilities',
      icon: '⚡',
      budget: 300,
      spent: 280,
      color: 'from-yellow-500 to-orange-500',
      expenses: [
        { id: 1, name: 'Electric Bill', amount: 125.00, date: '2024-02-01' },
        { id: 2, name: 'Internet', amount: 75.00, date: '2024-02-01' },
        { id: 3, name: 'Netflix', amount: 15.99, date: '2024-02-05' },
      ],
    },
    {
      id: 5,
      name: 'Healthcare',
      icon: '💊',
      budget: 150,
      spent: 45,
      color: 'from-green-500 to-emerald-500',
      expenses: [
        { id: 1, name: 'Pharmacy', amount: 45.00, date: '2024-02-08' },
      ],
    },
    {
      id: 6,
      name: 'Entertainment',
      icon: '🎬',
      budget: 200,
      spent: 230,
      color: 'from-purple-500 to-pink-500',
      expenses: [
        { id: 1, name: 'Cinema', amount: 35.00, date: '2024-02-12' },
        { id: 2, name: 'Concert', amount: 120.00, date: '2024-02-09' },
        { id: 3, name: 'Games', amount: 75.00, date: '2024-02-07' },
      ],
    },
  ])

  const [newCategory, setNewCategory] = useState({
    name: '',
    budget: '',
    icon: '🍔',
    color: 'from-orange-500 to-yellow-500',
  })

  const [newExpense, setNewExpense] = useState({
    name: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
  })

  // Stats
  const totalBudget = categories.reduce((acc, c) => acc + c.budget, 0)
  const totalSpent = categories.reduce((acc, c) => acc + c.spent, 0)
  const totalRemaining = totalBudget - totalSpent
  const overBudgetCategories = categories.filter(c => c.spent > c.budget)
  const savingsFromIncome = monthlyIncome - totalSpent

  const handleAddCategory = () => {
    if (!newCategory.name || !newCategory.budget) {
      toast.error('Please fill in required fields!')
      return
    }

    const category = {
      id: Date.now(),
      name: newCategory.name,
      budget: parseFloat(newCategory.budget),
      spent: 0,
      icon: newCategory.icon,
      color: newCategory.color,
      expenses: [],
    }

    setCategories([...categories, category])
    setShowAddCategory(false)
    setNewCategory({ name: '', budget: '', icon: '🍔', color: 'from-orange-500 to-yellow-500' })
    toast.success('Budget category added! 💰')
  }

  const handleDeleteCategory = (id) => {
    setCategories(categories.filter(c => c.id !== id))
    setShowDeleteConfirm(null)
    toast.success('Category deleted!')
  }

  const handleAddExpense = () => {
    if (!newExpense.name || !newExpense.amount) {
      toast.error('Please fill in all fields!')
      return
    }

    const amount = parseFloat(newExpense.amount)
    const expense = {
      id: Date.now(),
      name: newExpense.name,
      amount,
      date: newExpense.date,
    }

    setCategories(categories.map(c =>
      c.id === showAddExpense.id
        ? {
            ...c,
            spent: c.spent + amount,
            expenses: [expense, ...c.expenses],
          }
        : c
    ))

    const cat = categories.find(c => c.id === showAddExpense.id)
    if (cat.spent + amount > cat.budget) {
      toast.error(`⚠️ Over budget for ${cat.name}!`)
    } else {
      toast.success(`Expense added to ${cat.name}!`)
    }

    setShowAddExpense(null)
    setNewExpense({ name: '', amount: '', date: new Date().toISOString().split('T')[0] })
  }

  const handleUpdateBudget = (id, newBudget) => {
    setCategories(categories.map(c =>
      c.id === id ? { ...c, budget: parseFloat(newBudget) } : c
    ))
    toast.success('Budget updated!')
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
                Budget Tracker
              </h1>
              <p className="text-xs text-secondary">
                {formatCurrency(totalSpent)} spent of {formatCurrency(totalBudget)}
              </p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={() => setShowAddCategory(true)}
            leftIcon={<Plus size={16} />}
            className="bg-gradient-to-r from-accent-purple to-accent-blue hover:shadow-lg hover:shadow-accent-purple/50"
          >
            Add Category
          </Button>
        </div>
      </header>

      <main className="px-4 py-6 max-w-4xl mx-auto space-y-6 relative z-10">

        {/* Monthly Income Card */}
        <Card className="p-5 relative overflow-hidden animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/10 to-accent-blue/10"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-secondary text-sm mb-1 flex items-center gap-2">
                <TrendingUp size={16} className="text-success" />
                Monthly Income
              </p>
              <h2 className="text-3xl font-bold text-white">{formatCurrency(monthlyIncome)}</h2>
              <p className={cn(
                "text-sm mt-1 font-medium",
                savingsFromIncome >= 0 ? 'text-success' : 'text-error'
              )}>
                {savingsFromIncome >= 0
                  ? `+${formatCurrency(savingsFromIncome)} remaining after expenses`
                  : `${formatCurrency(Math.abs(savingsFromIncome))} over income!`
                }
              </p>
            </div>
            <button
              onClick={() => { setTempIncome(String(monthlyIncome)); setShowEditIncome(true) }}
              className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all hover:scale-110"
            >
              <Edit size={18} className="text-white" />
            </button>
          </div>
        </Card>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
          {[
            {
              label: 'Total Budget',
              value: formatCurrency(totalBudget),
              icon: BarChart3,
              color: 'from-blue-500 to-cyan-500',
              subtext: `${categories.length} categories`,
            },
            {
              label: 'Total Spent',
              value: formatCurrency(totalSpent),
              icon: ShoppingCart,
              color: 'from-red-500 to-pink-500',
              subtext: `${Math.round((totalSpent / totalBudget) * 100)}% used`,
            },
            {
              label: 'Remaining',
              value: formatCurrency(Math.max(totalRemaining, 0)),
              icon: DollarSign,
              color: totalRemaining >= 0 ? 'from-green-500 to-emerald-500' : 'from-red-500 to-pink-500',
              subtext: totalRemaining >= 0 ? 'Under budget ✅' : 'Over budget ⚠️',
            },
            {
              label: 'Over Budget',
              value: overBudgetCategories.length,
              icon: AlertCircle,
              color: overBudgetCategories.length > 0 ? 'from-orange-500 to-red-500' : 'from-green-500 to-emerald-500',
              subtext: overBudgetCategories.length > 0 ? 'Need attention!' : 'All good! 🎉',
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
                <p className="text-xs text-muted">{stat.subtext}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Overall Budget Progress */}
        <Card className="p-5 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <PieChart size={16} className="text-accent-purple" />
              Overall Budget Usage
            </h3>
            <span className="text-sm font-bold text-white">
              {Math.round((totalSpent / totalBudget) * 100)}%
            </span>
          </div>
          <div className="h-4 bg-white/5 rounded-full overflow-hidden mb-3">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-700 bg-gradient-to-r",
                (totalSpent / totalBudget) > 1
                  ? 'from-red-500 to-pink-500'
                  : (totalSpent / totalBudget) > 0.8
                    ? 'from-orange-500 to-yellow-500'
                    : 'from-accent-purple to-accent-blue'
              )}
              style={{ width: `${Math.min((totalSpent / totalBudget) * 100, 100)}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-secondary">
            <span>Spent: {formatCurrency(totalSpent)}</span>
            <span>Budget: {formatCurrency(totalBudget)}</span>
          </div>
        </Card>

        {/* Tabs */}
        <div className="flex gap-2 animate-slide-up" style={{ animationDelay: '300ms' }}>
          {[
            { value: 'overview', label: '📊 Overview' },
            { value: 'categories', label: '📂 Categories' },
            { value: 'alerts', label: `⚠️ Alerts (${overBudgetCategories.length})` },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-all hover:scale-105 whitespace-nowrap",
                activeTab === tab.value
                  ? "bg-accent-purple text-white"
                  : "bg-elevated text-secondary hover:text-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {[...categories]
              .sort((a, b) => (b.spent / b.budget) - (a.spent / a.budget))
              .map((category, index) => {
                const percentage = (category.spent / category.budget) * 100
                const isOver = category.spent > category.budget

                return (
                  <Card
                    key={category.id}
                    className={cn(
                      "p-4 hover:scale-[1.01] transition-all animate-slide-up",
                      isOver && "border-error/30 bg-error/5"
                    )}
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={cn(
                        "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl flex-shrink-0",
                        category.color
                      )}>
                        {category.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-bold text-white">{category.name}</p>
                          {isOver && (
                            <Badge variant="error" size="sm">
                              <AlertCircle size={10} className="mr-1" />
                              Over budget
                            </Badge>
                          )}
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className={cn("font-medium", isOver ? 'text-error' : 'text-white')}>
                            {formatCurrency(category.spent)}
                          </span>
                          <span className="text-secondary">of {formatCurrency(category.budget)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="h-2.5 bg-white/5 rounded-full overflow-hidden mb-2">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-700 bg-gradient-to-r",
                          isOver ? 'from-red-500 to-pink-500' : category.color
                        )}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      ></div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className={cn(
                        "text-xs font-medium",
                        isOver ? 'text-error' : percentage > 80 ? 'text-warning' : 'text-success'
                      )}>
                        {isOver
                          ? `Over by ${formatCurrency(category.spent - category.budget)}`
                          : `${formatCurrency(category.budget - category.spent)} remaining`
                        }
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setShowAddExpense(category)}
                          className="text-xs text-accent-blue hover:text-accent-purple transition-colors px-2 py-1 rounded-lg hover:bg-white/5"
                        >
                          + Add expense
                        </button>
                        <span className={cn(
                          "text-xs font-bold",
                          isOver ? 'text-error' : 'text-white'
                        )}>
                          {Math.round(percentage)}%
                        </span>
                      </div>
                    </div>
                  </Card>
                )
              })}
          </div>
        )}

        {/* Categories Tab */}
        {activeTab === 'categories' && (
          <div className="space-y-4">
            {categories.map((category, index) => (
              <Card key={category.id} className="p-4 animate-slide-up" style={{ animationDelay: `${index * 80}ms` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={cn("w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl", category.color)}>
                    {category.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white">{category.name}</p>
                    <p className="text-xs text-secondary">{category.expenses.length} expenses this month</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowAddExpense(category)}
                      className="p-2 rounded-lg bg-accent-purple/10 hover:bg-accent-purple/20 transition-all hover:scale-110"
                    >
                      <Plus size={16} className="text-accent-purple" />
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(category.id)}
                      className="p-2 rounded-lg bg-error/10 hover:bg-error/20 transition-all hover:scale-110"
                    >
                      <Trash2 size={16} className="text-error" />
                    </button>
                  </div>
                </div>

                {/* Expenses List */}
                {category.expenses.length > 0 && (
                  <div className="space-y-2 border-t border-white/5 pt-3">
                    {category.expenses.slice(0, 3).map((expense) => (
                      <div key={expense.id} className="flex justify-between items-center py-1">
                        <div>
                          <p className="text-xs font-medium text-white">{expense.name}</p>
                          <p className="text-xs text-muted">{new Date(expense.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                        </div>
                        <p className="text-sm font-bold text-error">-{formatCurrency(expense.amount)}</p>
                      </div>
                    ))}
                    {category.expenses.length > 3 && (
                      <p className="text-xs text-accent-blue text-center pt-1">
                        +{category.expenses.length - 3} more expenses
                      </p>
                    )}
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}

        {/* Alerts Tab */}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            {overBudgetCategories.length === 0 ? (
              <Card className="p-12 text-center animate-scale-in">
                <CheckCircle size={48} className="text-success mx-auto mb-4" />
                <p className="text-white font-medium mb-2">All within budget! 🎉</p>
                <p className="text-sm text-secondary">Keep up the great work!</p>
              </Card>
            ) : (
              <>
                <div className="p-4 bg-error/10 border border-error/20 rounded-xl">
                  <div className="flex items-center gap-3">
                    <AlertCircle size={20} className="text-error" />
                    <div>
                      <p className="text-sm font-bold text-white">{overBudgetCategories.length} categories over budget</p>
                      <p className="text-xs text-secondary">
                        Total overspent: {formatCurrency(overBudgetCategories.reduce((acc, c) => acc + (c.spent - c.budget), 0))}
                      </p>
                    </div>
                  </div>
                </div>

                {overBudgetCategories.map((category, index) => {
                  const overspent = category.spent - category.budget
                  const percentage = (category.spent / category.budget) * 100

                  return (
                    <Card
                      key={category.id}
                      className="p-4 border-error/20 bg-error/5 animate-slide-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className={cn("w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl", category.color)}>
                          {category.icon}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-white">{category.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="error" size="sm">Over by {formatCurrency(overspent)}</Badge>
                            <span className="text-xs text-secondary">{Math.round(percentage)}% used</span>
                          </div>
                        </div>
                      </div>

                      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden mb-3">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-red-500 to-pink-500 transition-all duration-700"
                          style={{ width: '100%' }}
                        ></div>
                      </div>

                      <div className="flex justify-between text-xs">
                        <span className="text-error font-medium">Spent: {formatCurrency(category.spent)}</span>
                        <span className="text-secondary">Budget: {formatCurrency(category.budget)}</span>
                      </div>

                      <div className="mt-3 p-3 bg-white/5 rounded-lg">
                        <p className="text-xs text-secondary flex items-center gap-1">
                          <AlertCircle size={12} className="text-warning" />
                          Consider increasing budget or reducing spending in this category
                        </p>
                      </div>
                    </Card>
                  )
                })}
              </>
            )}
          </div>
        )}
      </main>

      {/* Edit Income Modal */}
      {showEditIncome && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-sm p-6 space-y-5 animate-scale-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Edit Monthly Income</h2>
              <button onClick={() => setShowEditIncome(false)} className="p-2 hover:bg-white/5 rounded-xl">
                <X size={20} className="text-secondary" />
              </button>
            </div>

            <Input
              label="Monthly Income"
              type="number"
              placeholder="0.00"
              value={tempIncome}
              onChange={(e) => setTempIncome(e.target.value)}
              leftIcon={<DollarSign size={18} />}
            />

            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setShowEditIncome(false)}>
                Cancel
              </Button>
              <Button fullWidth onClick={() => {
                const val = parseFloat(tempIncome)
                if (val > 0) {
                  setMonthlyIncome(val)
                  setShowEditIncome(false)
                  toast.success('Income updated!')
                } else {
                  toast.error('Please enter a valid amount!')
                }
              }} leftIcon={<Check size={18} />}>
                Save
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Add Category Modal */}
      {showAddCategory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-6 space-y-5 animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Add Budget Category</h2>
              <button onClick={() => setShowAddCategory(false)} className="p-2 hover:bg-white/5 rounded-xl">
                <X size={20} className="text-secondary" />
              </button>
            </div>

            <div className="space-y-4">
              <Input
                label="Category Name *"
                placeholder="e.g. Food & Dining"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
              />

              <Input
                label="Monthly Budget *"
                type="number"
                placeholder="0.00"
                value={newCategory.budget}
                onChange={(e) => setNewCategory({ ...newCategory, budget: e.target.value })}
                leftIcon={<DollarSign size={18} />}
              />

              {/* Icon Picker */}
              <div>
                <label className="text-sm font-medium text-white mb-2 block">Icon</label>
                <div className="grid grid-cols-8 gap-2">
                  {CATEGORY_ICONS.map(({ icon }) => (
                    <button
                      key={icon}
                      onClick={() => setNewCategory({ ...newCategory, icon })}
                      className={cn(
                        "p-2 rounded-xl text-xl transition-all hover:scale-110",
                        newCategory.icon === icon
                          ? "bg-accent-purple/20 ring-2 ring-accent-purple"
                          : "hover:bg-white/5"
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
                  {BUDGET_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setNewCategory({ ...newCategory, color })}
                      className={cn(
                        "h-8 rounded-lg bg-gradient-to-r transition-all hover:scale-110",
                        color,
                        newCategory.color === color && "ring-2 ring-white scale-110"
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Preview */}
              <div className="p-4 bg-elevated/50 rounded-xl">
                <p className="text-xs text-secondary mb-2">Preview</p>
                <div className="flex items-center gap-3">
                  <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-xl", newCategory.color)}>
                    {newCategory.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{newCategory.name || 'Category Name'}</p>
                    <p className="text-xs text-secondary">Budget: {newCategory.budget ? formatCurrency(parseFloat(newCategory.budget)) : '$0.00'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setShowAddCategory(false)}>
                Cancel
              </Button>
              <Button fullWidth onClick={handleAddCategory} leftIcon={<Plus size={18} />}>
                Add Category
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Add Expense Modal */}
      {showAddExpense && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-sm p-6 space-y-5 animate-scale-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Add Expense</h2>
              <button onClick={() => setShowAddExpense(null)} className="p-2 hover:bg-white/5 rounded-xl">
                <X size={20} className="text-secondary" />
              </button>
            </div>

            {/* Category Preview */}
            <div className={cn("p-3 rounded-xl bg-gradient-to-br flex items-center gap-3", showAddExpense.color)}>
              <span className="text-2xl">{showAddExpense.icon}</span>
              <div>
                <p className="text-white font-bold text-sm">{showAddExpense.name}</p>
                <p className="text-white/70 text-xs">
                  {formatCurrency(showAddExpense.spent)} / {formatCurrency(showAddExpense.budget)} used
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <Input
                label="Expense Name *"
                placeholder="e.g. McDonald's"
                value={newExpense.name}
                onChange={(e) => setNewExpense({ ...newExpense, name: e.target.value })}
              />
              <Input
                label="Amount *"
                type="number"
                placeholder="0.00"
                value={newExpense.amount}
                onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                leftIcon={<DollarSign size={18} />}
              />
              <Input
                label="Date"
                type="date"
                value={newExpense.date}
                onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
              />
            </div>

            {/* Quick Amounts */}
            <div>
              <p className="text-xs text-secondary mb-2">Quick amounts</p>
              <div className="grid grid-cols-4 gap-2">
                {[10, 25, 50, 100].map(amount => (
                  <button
                    key={amount}
                    onClick={() => setNewExpense({ ...newExpense, amount: String(amount) })}
                    className={cn(
                      "p-2 rounded-xl text-sm font-medium border transition-all hover:scale-105",
                      newExpense.amount === String(amount)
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
              <Button variant="secondary" fullWidth onClick={() => setShowAddExpense(null)}>
                Cancel
              </Button>
              <Button fullWidth onClick={handleAddExpense} leftIcon={<Plus size={18} />}>
                Add Expense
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
              <h2 className="text-xl font-bold text-white mb-2">Delete Category?</h2>
              <p className="text-sm text-secondary">All expenses in this category will be lost.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setShowDeleteConfirm(null)}>Cancel</Button>
              <Button fullWidth onClick={() => handleDeleteCategory(showDeleteConfirm)} className="bg-error hover:bg-error/80" leftIcon={<Trash2 size={18} />}>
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
      `}</style>
    </div>
  )
}