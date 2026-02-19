import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Send,
  User,
  DollarSign,
  CreditCard,
  MessageSquare,
  AlertCircle,
  CheckCircle,
  Search,
  Clock,
  TrendingUp,
  Users,
  Zap,
  Sparkles,
  X,
  ArrowRight,
} from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Avatar from '../components/ui/Avatar.jsx'
import BottomNav from '../components/navigation/BottomNav.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { useBalance } from '../context/BalanceContext.jsx'
import { cn } from '../lib/utils.js'

export default function TransferPage() {
  const navigate = useNavigate()
  const toast = useToast()
  const { balance, transfer } = useBalance()

  // Form state
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [selectedCard, setSelectedCard] = useState('card1')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  // Recent recipients
  const [recentRecipients, setRecentRecipients] = useState([
    { id: 1, name: 'Alice Smith', username: '@alice', avatar: 'AS', color: 'from-blue-500 to-cyan-500' },
    { id: 2, name: 'Bob Johnson', username: '@bob_j', avatar: 'BJ', color: 'from-purple-500 to-pink-500' },
    { id: 3, name: 'Charlie Davis', username: '@charlie', avatar: 'CD', color: 'from-green-500 to-emerald-500' },
  ])

  // Available cards
  const cards = [
    { id: 'card1', name: 'Main Card', number: '**** 1234', balance: balance, color: 'from-purple-500 to-pink-500' },
    { id: 'card2', name: 'Savings', number: '**** 5678', balance: 8920.00, color: 'from-blue-500 to-cyan-500' },
  ]

  // Quick amounts
  const quickAmounts = [50, 100, 200, 500]

  // Validation
  const isFormValid = () => {
    if (!recipient.trim()) {
      toast.error('Please enter recipient username')
      return false
    }
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter valid amount')
      return false
    }
    const selectedCardData = cards.find(c => c.id === selectedCard)
    if (parseFloat(amount) > selectedCardData.balance) {
      toast.error('Insufficient balance')
      return false
    }
    return true
  }

  // Handle transfer
  const handleTransfer = () => {
    if (!isFormValid()) return
    setShowConfirmation(true)
  }

  // Confirm and process transfer
  const confirmTransfer = () => {
    setShowConfirmation(false)
    setIsProcessing(true)

    // Simulate API call
    setTimeout(() => {
      // Use global transfer function
      transfer(recipient, amount, note)

      setIsProcessing(false)
      setShowSuccess(true)
      
      toast.success(`Successfully sent $${amount} to ${recipient}!`)

      // Reset form after 2 seconds
      setTimeout(() => {
        setShowSuccess(false)
        setRecipient('')
        setAmount('')
        setNote('')
      }, 2000)
    }, 2000)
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
        <div className="flex items-center justify-between max-w-md mx-auto">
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
                Send Money
              </h1>
              <p className="text-xs text-secondary">Transfer funds instantly</p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 max-w-md mx-auto space-y-6 relative z-10">
        {/* Balance Card */}
        <Card className="p-6 bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 border-accent-purple/20 animate-slide-up">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-secondary">Available Balance</span>
            <Badge variant="success" size="sm">
              <Zap size={10} className="mr-1" />
              Instant
            </Badge>
          </div>
          <p className="text-3xl font-bold text-white mb-4">
            ${cards.find(c => c.id === selectedCard)?.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <div className="flex items-center gap-2 text-xs text-secondary">
            <CreditCard size={14} />
            <span>{cards.find(c => c.id === selectedCard)?.name}</span>
            <span>•</span>
            <span>{cards.find(c => c.id === selectedCard)?.number}</span>
          </div>
        </Card>

        {/* Recent Recipients */}
        <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-between mb-3 px-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Users size={16} className="text-accent-blue" />
              Recent
            </h3>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {recentRecipients.map((person) => (
              <button
                key={person.id}
                onClick={() => setRecipient(person.username)}
                className={cn(
                  "flex flex-col items-center gap-2 min-w-[70px] p-3 rounded-xl transition-all hover:scale-105",
                  recipient === person.username ? "bg-accent-purple/20 ring-2 ring-accent-purple" : "bg-elevated hover:bg-white/5"
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-full bg-gradient-to-br flex items-center justify-center font-bold text-white",
                  person.color
                )}>
                  {person.avatar}
                </div>
                <span className="text-xs text-white font-medium truncate max-w-full">
                  {person.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Transfer Form */}
        <div className="space-y-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
          {/* Recipient */}
          <div>
            <label className="text-sm font-medium text-white mb-2 block">
              Send to
            </label>
            <Input
              placeholder="Enter username or email"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              leftIcon={<User size={18} />}
              rightIcon={
                <button className="text-accent-blue hover:text-accent-purple transition-colors">
                  <Search size={18} />
                </button>
              }
            />
          </div>

          {/* Amount */}
          <div>
            <label className="text-sm font-medium text-white mb-2 block">
              Amount
            </label>
            <Input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              leftIcon={<DollarSign size={18} />}
              className="text-2xl font-bold"
            />
            
            {/* Quick amounts */}
            <div className="flex gap-2 mt-3">
              {quickAmounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => setAmount(amt.toString())}
                  className={cn(
                    "flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all hover:scale-105",
                    amount === amt.toString()
                      ? "bg-accent-purple text-white"
                      : "bg-elevated text-secondary hover:text-white hover:bg-white/5"
                  )}
                >
                  ${amt}
                </button>
              ))}
            </div>
          </div>

          {/* Select Card */}
          <div>
            <label className="text-sm font-medium text-white mb-2 block">
              From
            </label>
            <div className="space-y-2">
              {cards.map((card) => (
                <button
                  key={card.id}
                  onClick={() => setSelectedCard(card.id)}
                  className={cn(
                    "w-full p-4 rounded-xl border transition-all hover:scale-[1.02]",
                    selectedCard === card.id
                      ? "bg-accent-purple/10 border-accent-purple"
                      : "bg-elevated border-border hover:border-accent-purple/50"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center",
                        card.color
                      )}>
                        <CreditCard size={20} className="text-white" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-white">{card.name}</p>
                        <p className="text-xs text-secondary">{card.number}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">
                        ${card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </p>
                      {selectedCard === card.id && (
                        <CheckCircle size={16} className="text-accent-purple ml-auto mt-1" />
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="text-sm font-medium text-white mb-2 block">
              Note (Optional)
            </label>
            <Input
              placeholder="Add a message..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              leftIcon={<MessageSquare size={18} />}
            />
          </div>
        </div>

        {/* Transfer Button */}
        <Button
          fullWidth
          size="lg"
          onClick={handleTransfer}
          leftIcon={<Send size={20} />}
          className="bg-gradient-to-r from-accent-purple to-accent-blue hover:shadow-lg hover:shadow-accent-purple/50 animate-slide-up"
          style={{ animationDelay: '300ms' }}
        >
          Send ${amount || '0.00'}
        </Button>

        {/* Info */}
        <Card className="p-4 bg-accent-blue/5 border-accent-blue/20 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <div className="flex gap-3">
            <AlertCircle size={20} className="text-accent-blue flex-shrink-0 mt-0.5" />
            <div className="text-sm text-secondary">
              <p className="text-white font-medium mb-1">Instant Transfer</p>
              <p>Funds will be available immediately. No fees applied.</p>
            </div>
          </div>
        </Card>
      </main>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-6 space-y-6 animate-scale-in">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle size={32} className="text-accent-purple" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Confirm Transfer</h2>
              <p className="text-sm text-secondary">
                Please review the details before confirming
              </p>
            </div>

            <div className="space-y-3 p-4 bg-elevated/50 rounded-xl">
              <div className="flex justify-between text-sm">
                <span className="text-secondary">Recipient</span>
                <span className="text-white font-medium">{recipient}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-secondary">Amount</span>
                <span className="text-white font-bold text-lg">${parseFloat(amount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-secondary">From</span>
                <span className="text-white font-medium">
                  {cards.find(c => c.id === selectedCard)?.name}
                </span>
              </div>
              {note && (
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Note</span>
                  <span className="text-white font-medium">{note}</span>
                </div>
              )}
              <div className="flex justify-between text-sm pt-3 border-t border-white/5">
                <span className="text-secondary">Fee</span>
                <span className="text-success font-medium">FREE</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowConfirmation(false)}
              >
                Cancel
              </Button>
              <Button
                fullWidth
                onClick={confirmTransfer}
                leftIcon={<Send size={18} />}
                className="bg-gradient-to-r from-accent-purple to-accent-blue"
              >
                Confirm
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Processing Modal */}
      {isProcessing && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-sm p-8 text-center animate-scale-in">
            <div className="w-16 h-16 border-4 border-accent-purple/30 border-t-accent-purple rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="text-lg font-bold text-white mb-2">Processing Transfer</h3>
            <p className="text-sm text-secondary">Please wait...</p>
          </Card>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-md p-8 text-center animate-scale-in">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <CheckCircle size={40} className="text-success" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Transfer Successful!</h2>
            <p className="text-secondary mb-6">
              ${parseFloat(amount).toFixed(2)} sent to {recipient}
            </p>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => navigate('/transactions')}
                leftIcon={<Clock size={18} />}
              >
                View History
              </Button>
              <Button
                fullWidth
                onClick={() => navigate('/dashboard')}
                leftIcon={<ArrowRight size={18} />}
              >
                Go Home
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