import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  CreditCard,
  Plus,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  MoreVertical,
  Trash2,
  Settings,
  Download,
  Copy,
  ChevronRight,
  Wifi,
  Smartphone,
  Shield,
  Zap,
  DollarSign,
  TrendingUp,
  Calendar,
  AlertCircle,
  Check,
  X,
  RefreshCw,
  Sparkles,
  Star,
  User,
  Activity,
  ShoppingCart,
  Globe,
  Clock,
  Award,
  TrendingDown,
} from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Input from '../components/ui/Input.jsx'
import BottomNav from '../components/navigation/BottomNav.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatCurrency, formatDate } from '../utils/formatters.js'
import { cn } from '../lib/utils.js'

export default function CardsPage() {
  const navigate = useNavigate()
  const toast = useToast()
  
  const [cards, setCards] = useState([
    {
      id: 1,
      type: 'physical',
      cardNumber: '4532 1234 5678 9010',
      cardHolder: 'ALEX MORGAN',
      expiryDate: '12/25',
      cvv: '123',
      balance: 5240.50,
      status: 'active',
      frozen: false,
      gradient: 'from-purple-500 via-pink-500 to-red-500',
      cardType: 'Visa',
      isPrimary: true,
      spendingLimit: 10000,
      spent: 3200,
      transactions: 145,
      lastUsed: '2 hours ago',
      createdDate: '2024-01-15',
    },
    {
      id: 2,
      type: 'virtual',
      cardNumber: '5425 2334 3010 9903',
      cardHolder: 'ALEX MORGAN',
      expiryDate: '09/26',
      cvv: '456',
      balance: 1500.00,
      status: 'active',
      frozen: false,
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      cardType: 'Mastercard',
      isPrimary: false,
      spendingLimit: 5000,
      spent: 1200,
      transactions: 67,
      lastUsed: '1 day ago',
      createdDate: '2024-02-01',
    },
    {
      id: 3,
      type: 'physical',
      cardNumber: '3782 8224 6310 005',
      cardHolder: 'ALEX MORGAN',
      expiryDate: '03/27',
      cvv: '789',
      balance: 8920.00,
      status: 'active',
      frozen: true,
      gradient: 'from-orange-500 via-yellow-500 to-amber-500',
      cardType: 'Amex',
      isPrimary: false,
      spendingLimit: 15000,
      spent: 5600,
      transactions: 234,
      lastUsed: '3 days ago',
      createdDate: '2023-12-10',
    },
  ])

  const [selectedCard, setSelectedCard] = useState(null)
  const [showCardDetails, setShowCardDetails] = useState(false)
  const [showAddCard, setShowAddCard] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)
  const [showSettings, setShowSettings] = useState(null)
  const [visibleCards, setVisibleCards] = useState({})
  const [flippedCards, setFlippedCards] = useState({})
  const [loadingActions, setLoadingActions] = useState({})

  const [newCard, setNewCard] = useState({
    type: 'virtual',
    cardHolder: 'ALEX MORGAN',
  })

  const totalBalance = cards.reduce((acc, card) => acc + card.balance, 0)
  const activeCards = cards.filter(c => !c.frozen).length
  const frozenCards = cards.filter(c => c.frozen).length
  const totalSpent = cards.reduce((acc, card) => acc + card.spent, 0)
  const totalTransactions = cards.reduce((acc, card) => acc + card.transactions, 0)

  const toggleCardVisibility = (cardId) => {
    setVisibleCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }))
  }

  const flipCard = (cardId) => {
    setFlippedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }))
  }

  const toggleFreeze = (cardId) => {
    setLoadingActions({ ...loadingActions, [cardId]: true })
    
    setTimeout(() => {
      const card = cards.find(c => c.id === cardId)
      setCards(cards.map(c =>
        c.id === cardId
          ? { ...c, frozen: !c.frozen }
          : c
      ))
      setLoadingActions({ ...loadingActions, [cardId]: false })
      toast.success(`Card ${card.frozen ? 'unfrozen' : 'frozen'} successfully!`)
    }, 1000)
  }

  const deleteCard = (cardId) => {
    setCards(cards.filter(c => c.id !== cardId))
    setShowDeleteConfirm(null)
    toast.success('Card deleted successfully!')
  }

  const setPrimaryCard = (cardId) => {
    setCards(cards.map(card => ({
      ...card,
      isPrimary: card.id === cardId
    })))
    toast.success('Primary card updated!')
  }

  const handleAddCard = () => {
    const newCardData = {
      id: cards.length + 1,
      type: newCard.type,
      cardNumber: newCard.type === 'virtual' 
        ? `${Math.floor(Math.random() * 10000)} ${Math.floor(Math.random() * 10000)} ${Math.floor(Math.random() * 10000)} ${Math.floor(Math.random() * 10000)}`
        : '',
      cardHolder: newCard.cardHolder,
      expiryDate: `${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}/27`,
      cvv: String(Math.floor(Math.random() * 900) + 100),
      balance: 0,
      status: 'active',
      frozen: false,
      gradient: [
        'from-emerald-500 via-green-500 to-teal-500',
        'from-indigo-500 via-purple-500 to-pink-500',
        'from-rose-500 via-red-500 to-orange-500',
      ][Math.floor(Math.random() * 3)],
      cardType: newCard.type === 'virtual' ? 'Virtual' : 'Visa',
      isPrimary: false,
      spendingLimit: 5000,
      spent: 0,
      transactions: 0,
      lastUsed: 'Never',
      createdDate: new Date().toISOString().split('T')[0],
    }
    
    setCards([...cards, newCardData])
    setShowAddCard(false)
    setNewCard({ type: 'virtual', cardHolder: 'ALEX MORGAN' })
    toast.success('Card added successfully!')
  }

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text)
    toast.success(`${label} copied to clipboard!`)
  }

  const cardStats = [
    {
      icon: DollarSign,
      label: 'Total Balance',
      value: formatCurrency(totalBalance),
      color: 'from-green-500 to-emerald-500',
      change: '+12.5%',
      subtext: 'All cards',
    },
    {
      icon: CreditCard,
      label: 'Active Cards',
      value: activeCards,
      color: 'from-blue-500 to-cyan-500',
      change: `${cards.length} total`,
      subtext: `${frozenCards} frozen`,
    },
    {
      icon: ShoppingCart,
      label: 'Total Spent',
      value: formatCurrency(totalSpent),
      color: 'from-purple-500 to-pink-500',
      change: '-8.3%',
      subtext: 'This month',
    },
    {
      icon: Activity,
      label: 'Transactions',
      value: totalTransactions,
      color: 'from-orange-500 to-yellow-500',
      change: '+15.2%',
      subtext: 'All time',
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
                My Cards
              </h1>
              <p className="text-xs text-secondary">{cards.length} cards • {formatCurrency(totalBalance)} total</p>
            </div>
          </div>
          
          <Button
            size="sm"
            onClick={() => setShowAddCard(true)}
            leftIcon={<Plus size={16} />}
            className="bg-gradient-to-r from-accent-purple to-accent-blue hover:shadow-lg hover:shadow-accent-purple/50"
          >
            Add Card
          </Button>
        </div>
      </header>

      <main className="px-4 py-6 max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {cardStats.map((stat, index) => (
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
                  <Badge variant="success" size="sm">
                    {stat.change}
                  </Badge>
                </div>
                <p className="text-xs text-secondary mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-xs text-muted">{stat.subtext}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <div 
              key={card.id} 
              className="animate-slide-up"
              style={{ animationDelay: `${(index + 4) * 100}ms` }}
            >
              {/* 3D Card Container */}
              <div 
                className="relative h-56 cursor-pointer group"
                style={{ perspective: '1000px' }}
                onClick={() => flipCard(card.id)}
              >
                <div 
                  className="relative w-full h-full transition-transform duration-700"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: flippedCards[card.id] ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* Card Front */}
                  <div 
                    className={cn(
                      "absolute inset-0 rounded-2xl p-6 shadow-2xl bg-gradient-to-br hover:shadow-accent-purple/20 transition-all",
                      card.gradient,
                      card.frozen && "opacity-60 grayscale"
                    )}
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30 rounded-2xl"></div>
                    
                    <div className="relative h-full flex flex-col justify-between">
                      {/* Card Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center">
                            <Wifi size={20} className="text-white" />
                          </div>
                          <div>
                            {card.isPrimary && (
                              <Badge variant="success" size="sm" className="bg-white/20 text-white border-white/30 mb-1">
                                <Star size={10} className="mr-1 fill-current" />
                                Primary
                              </Badge>
                            )}
                            <Badge variant="neutral" size="sm" className="bg-white/20 text-white border-white/30">
                              {card.type === 'physical' ? 'Physical' : 'Virtual'}
                            </Badge>
                          </div>
                        </div>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setShowSettings(card.id)
                          }}
                          className="p-2 hover:bg-white/20 rounded-lg transition-all hover:scale-110"
                        >
                          <MoreVertical size={18} className="text-white" />
                        </button>
                      </div>

                      {/* Card Number */}
                      <div>
                        <p className="text-white/70 text-xs mb-2 font-medium">Card Number</p>
                        <p className="text-white text-xl font-bold tracking-wider font-mono">
                          {visibleCards[card.id] 
                            ? card.cardNumber 
                            : card.cardNumber.replace(/\d(?=\d{4})/g, '•')
                          }
                        </p>
                      </div>

                      {/* Card Footer */}
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-white/70 text-[10px] mb-1 uppercase">Card Holder</p>
                          <p className="text-white text-sm font-bold">{card.cardHolder}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-white/70 text-[10px] mb-1 uppercase">Expires</p>
                          <p className="text-white text-sm font-bold">{card.expiryDate}</p>
                        </div>
                      </div>

                      {/* Frozen Overlay */}
                      {card.frozen && (
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                          <div className="text-center">
                            <Lock size={32} className="text-white mx-auto mb-2" />
                            <p className="text-white font-bold">Card Frozen</p>
                            <p className="text-white/70 text-xs mt-1">Tap to view details</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Back */}
                  <div 
                    className={cn(
                      "absolute inset-0 rounded-2xl p-6 shadow-2xl bg-gradient-to-br",
                      card.gradient
                    )}
                    style={{ 
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    <div className="relative h-full flex flex-col justify-between">
                      {/* Magnetic Strip */}
                      <div className="w-full h-12 bg-black/40 -mx-6 mt-4"></div>

                      {/* CVV */}
                      <div className="bg-white/90 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-xs text-gray-600 font-medium">CVV</p>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleCardVisibility(card.id)
                            }}
                            className="p-1 hover:bg-gray-200 rounded transition-colors"
                          >
                            {visibleCards[card.id] ? (
                              <EyeOff size={14} className="text-gray-600" />
                            ) : (
                              <Eye size={14} className="text-gray-600" />
                            )}
                          </button>
                        </div>
                        <p className="text-2xl font-bold text-gray-900 tracking-widest">
                          {visibleCards[card.id] ? card.cvv : '•••'}
                        </p>
                      </div>

                      {/* Card Info */}
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-white/70 text-xs mb-1">Balance</p>
                          <p className="text-white text-xl font-bold">{formatCurrency(card.balance)}</p>
                        </div>
                        <div className="text-white text-2xl font-bold">
                          {card.cardType}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Stats */}
              <Card className="p-4 mt-4">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-secondary mb-1">Spent</p>
                    <p className="text-sm font-bold text-white">{formatCurrency(card.spent)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-secondary mb-1">Limit</p>
                    <p className="text-sm font-bold text-white">{formatCurrency(card.spendingLimit)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-secondary mb-1">Transactions</p>
                    <p className="text-sm font-bold text-white">{card.transactions}</p>
                  </div>
                </div>
                
                {/* Spending Progress */}
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-secondary">Spending Progress</span>
                    <span className="text-white font-medium">{Math.round((card.spent / card.spendingLimit) * 100)}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-500 bg-gradient-to-r",
                        (card.spent / card.spendingLimit) > 0.8 ? 'from-red-500 to-pink-500' : 'from-green-500 to-emerald-500'
                      )}
                      style={{ width: `${(card.spent / card.spendingLimit) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </Card>

              {/* Card Actions */}
              <div className="grid grid-cols-3 gap-2 mt-4">
                <button
                  onClick={() => toggleFreeze(card.id)}
                  disabled={loadingActions[card.id]}
                  className={cn(
                    "p-3 rounded-xl border transition-all hover:scale-105 flex flex-col items-center gap-1",
                    card.frozen 
                      ? "border-success/30 bg-success/10 hover:bg-success/20" 
                      : "border-warning/30 bg-warning/10 hover:bg-warning/20"
                  )}
                >
                  {loadingActions[card.id] ? (
                    <RefreshCw size={16} className="animate-spin text-white" />
                  ) : card.frozen ? (
                    <Unlock size={16} className="text-success" />
                  ) : (
                    <Lock size={16} className="text-warning" />
                  )}
                  <span className="text-xs text-white">
                    {card.frozen ? 'Unfreeze' : 'Freeze'}
                  </span>
                </button>

                <button
                  onClick={() => setSelectedCard(card)}
                  className="p-3 rounded-xl border border-accent-blue/30 bg-accent-blue/10 hover:bg-accent-blue/20 transition-all hover:scale-105 flex flex-col items-center gap-1"
                >
                  <Eye size={16} className="text-accent-blue" />
                  <span className="text-xs text-white">Details</span>
                </button>

                <button
                  onClick={() => setShowDeleteConfirm(card.id)}
                  className="p-3 rounded-xl border border-error/30 bg-error/10 hover:bg-error/20 transition-all hover:scale-105 flex flex-col items-center gap-1"
                >
                  <Trash2 size={16} className="text-error" />
                  <span className="text-xs text-white">Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {cards.length === 0 && (
          <Card className="p-12 text-center animate-scale-in">
            <CreditCard size={48} className="text-secondary mx-auto mb-4" />
            <p className="text-white font-medium mb-2">No cards yet</p>
            <p className="text-sm text-secondary mb-6">Add your first card to get started</p>
            <Button
              onClick={() => setShowAddCard(true)}
              leftIcon={<Plus size={18} />}
            >
              Add Card
            </Button>
          </Card>
        )}
      </main>

      {/* Card Details Modal */}
      {selectedCard && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-2xl p-6 space-y-6 animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Card Details</h2>
              <button
                onClick={() => setSelectedCard(null)}
                className="p-2 hover:bg-white/5 rounded-xl transition-colors"
              >
                <X size={20} className="text-secondary" />
              </button>
            </div>

            {/* Card Preview */}
            <div className={cn(
              "rounded-2xl p-6 bg-gradient-to-br",
              selectedCard.gradient
            )}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  {selectedCard.isPrimary && (
                    <Badge variant="success" size="sm" className="bg-white/20 text-white border-white/30 mb-2">
                      <Star size={10} className="mr-1 fill-current" />
                      Primary Card
                    </Badge>
                  )}
                  <p className="text-white/70 text-xs">Card Number</p>
                  <p className="text-white text-lg font-bold tracking-wider">{selectedCard.cardNumber}</p>
                </div>
                <Badge variant="neutral" size="sm" className="bg-white/20 text-white border-white/30">
                  {selectedCard.type === 'physical' ? 'Physical' : 'Virtual'}
                </Badge>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-white/70 text-xs mb-1">Card Holder</p>
                  <p className="text-white font-bold">{selectedCard.cardHolder}</p>
                </div>
                <div className="text-right">
                  <p className="text-white/70 text-xs mb-1">Balance</p>
                  <p className="text-white font-bold text-xl">{formatCurrency(selectedCard.balance)}</p>
                </div>
              </div>
            </div>

            {/* Card Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Card Number', value: selectedCard.cardNumber, icon: CreditCard, copy: true },
                { label: 'Card Holder', value: selectedCard.cardHolder, icon: User },
                { label: 'Expiry Date', value: selectedCard.expiryDate, icon: Calendar },
                { label: 'CVV', value: selectedCard.cvv, icon: Shield, copy: true },
                { label: 'Balance', value: formatCurrency(selectedCard.balance), icon: DollarSign },
                { label: 'Type', value: selectedCard.type === 'physical' ? 'Physical Card' : 'Virtual Card', icon: CreditCard },
                { label: 'Status', value: selectedCard.frozen ? 'Frozen' : 'Active', icon: selectedCard.frozen ? Lock : Unlock },
                { label: 'Last Used', value: selectedCard.lastUsed, icon: Clock },
              ].map((item, index) => (
                <div 
                  key={index}
                  className="p-3 bg-elevated rounded-xl"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <item.icon size={14} className="text-accent-purple" />
                      <p className="text-xs text-secondary">{item.label}</p>
                    </div>
                    {item.copy && (
                      <button
                        onClick={() => copyToClipboard(item.value, item.label)}
                        className="p-1 hover:bg-white/5 rounded transition-colors"
                      >
                        <Copy size={12} className="text-secondary" />
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-white font-medium">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Spent', value: formatCurrency(selectedCard.spent), icon: TrendingDown, color: 'text-error' },
                { label: 'Limit', value: formatCurrency(selectedCard.spendingLimit), icon: Target, color: 'text-accent-blue' },
                { label: 'Transactions', value: selectedCard.transactions, icon: Activity, color: 'text-success' },
              ].map((stat, i) => (
                <div key={i} className="text-center p-3 bg-elevated rounded-xl">
                  <stat.icon size={20} className={cn("mx-auto mb-2", stat.color)} />
                  <p className="text-lg font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-xs text-secondary">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => {
                  setPrimaryCard(selectedCard.id)
                  setSelectedCard(null)
                }}
                disabled={selectedCard.isPrimary}
                leftIcon={<Star size={18} />}
              >
                {selectedCard.isPrimary ? 'Primary Card' : 'Set as Primary'}
              </Button>
              <Button
                variant="secondary"
                fullWidth
                leftIcon={<Download size={18} />}
                onClick={() => toast.info('Downloading card details...')}
              >
                Download
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Add Card Modal */}
      {showAddCard && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-6 space-y-6 animate-scale-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Add New Card</h2>
              <button
                onClick={() => setShowAddCard(false)}
                className="p-2 hover:bg-white/5 rounded-xl transition-colors"
              >
                <X size={20} className="text-secondary" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-white mb-2 block">Card Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'virtual', label: 'Virtual Card', icon: Smartphone, desc: 'Instant activation' },
                    { value: 'physical', label: 'Physical Card', icon: CreditCard, desc: '5-7 days delivery' },
                  ].map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setNewCard({ ...newCard, type: type.value })}
                      className={cn(
                        "p-4 rounded-xl border transition-all hover:scale-105",
                        newCard.type === type.value
                          ? "border-accent-purple bg-accent-purple/10"
                          : "border-border hover:border-accent-purple/30"
                      )}
                    >
                      <type.icon size={24} className={cn(
                        "mx-auto mb-2",
                        newCard.type === type.value ? "text-accent-purple" : "text-secondary"
                      )} />
                      <p className={cn(
                        "text-sm font-medium mb-1",
                        newCard.type === type.value ? "text-white" : "text-secondary"
                      )}>
                        {type.label}
                      </p>
                      <p className="text-xs text-muted">{type.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <Input
                label="Card Holder Name"
                value={newCard.cardHolder}
                onChange={(e) => setNewCard({ ...newCard, cardHolder: e.target.value.toUpperCase() })}
                placeholder="ALEX MORGAN"
                leftIcon={<User size={18} />}
              />

              {newCard.type === 'virtual' && (
                <div className="p-4 bg-accent-blue/10 border border-accent-blue/20 rounded-xl">
                  <div className="flex gap-3">
                    <Zap size={20} className="text-accent-blue flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-white mb-1">Instant Activation</p>
                      <p className="text-xs text-secondary">
                        Virtual cards are created instantly and can be used immediately for online purchases.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {newCard.type === 'physical' && (
                <div className="p-4 bg-warning/10 border border-warning/20 rounded-xl">
                  <div className="flex gap-3">
                    <AlertCircle size={20} className="text-warning flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-white mb-1">Delivery Time</p>
                      <p className="text-xs text-secondary">
                        Physical cards will be delivered to your registered address within 5-7 business days.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowAddCard(false)}
              >
                Cancel
              </Button>
              <Button
                fullWidth
                onClick={handleAddCard}
                leftIcon={<Plus size={18} />}
              >
                Add Card
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-sm p-6 space-y-6 animate-scale-in text-center">
            <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle size={32} className="text-error" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Delete Card?</h2>
              <p className="text-sm text-secondary">
                This action cannot be undone. The card will be permanently deleted.
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowDeleteConfirm(null)}
              >
                Cancel
              </Button>
              <Button
                fullWidth
                onClick={() => deleteCard(showDeleteConfirm)}
                className="bg-error hover:bg-error/80"
                leftIcon={<Trash2 size={18} />}
              >
                Delete
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Settings Menu */}
      {showSettings && (
        <div 
          className="fixed inset-0 z-50 animate-fade-in"
          onClick={() => setShowSettings(null)}
        >
          <div 
            className="absolute top-20 right-4 w-64 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="p-2">
              {[
                { icon: Star, label: 'Set as Primary', onClick: () => setPrimaryCard(showSettings) },
                { icon: Settings, label: 'Card Settings', onClick: () => toast.info('Settings coming soon!') },
                { icon: Download, label: 'Download Details', onClick: () => toast.info('Downloading...') },
                { icon: Lock, label: cards.find(c => c.id === showSettings)?.frozen ? 'Unfreeze Card' : 'Freeze Card', onClick: () => toggleFreeze(showSettings), danger: false },
                { icon: Trash2, label: 'Delete Card', onClick: () => setShowDeleteConfirm(showSettings), danger: true },
              ].map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    item.onClick()
                    setShowSettings(null)
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-lg transition-colors",
                    item.danger 
                      ? "hover:bg-error/10 text-error" 
                      : "hover:bg-white/5 text-white"
                  )}
                >
                  <item.icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </Card>
          </div>
        </div>
      )}

      <BottomNav />

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
        .animate-slide-up { animation: slide-up 0.5s ease-out; }
        .delay-1000 { animation-delay: 1s; }
      `}</style>
    </div>
  )
}