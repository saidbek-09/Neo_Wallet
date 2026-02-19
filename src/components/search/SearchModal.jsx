import React, { useState, useEffect } from 'react'
import { Search, X, Clock, TrendingUp, CreditCard, User, ArrowRight } from 'lucide-react'
import Card from '../ui/Card.jsx'
import { cn } from '../../lib/utils.js'
import { useNavigate } from 'react-router-dom'

export default function SearchModal({ isOpen, onClose }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [recentSearches, setRecentSearches] = useState([
    'Netflix payment',
    'Transfer to Alice',
    'My cards',
  ])

  // Mock search data
  const searchData = [
    { id: 1, type: 'transaction', title: 'Netflix Subscription', subtitle: '$15.99 • Today', icon: TrendingUp, path: '/transactions' },
    { id: 2, type: 'transaction', title: 'Freelance Payment', subtitle: '$1,250 • Yesterday', icon: TrendingUp, path: '/transactions' },
    { id: 3, type: 'page', title: 'Cards', subtitle: 'Manage your cards', icon: CreditCard, path: '/cards' },
    { id: 4, type: 'page', title: 'Profile', subtitle: 'View your profile', icon: User, path: '/profile' },
    { id: 5, type: 'transaction', title: 'Grocery Store', subtitle: '$84.32 • Yesterday', icon: TrendingUp, path: '/transactions' },
  ]

  // Search logic
  useEffect(() => {
    if (query.trim()) {
      const filtered = searchData.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(query.toLowerCase())
      )
      setResults(filtered)
    } else {
      setResults([])
    }
  }, [query])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        if (isOpen) {
          onClose()
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const handleSelect = (result) => {
    navigate(result.path)
    onClose()
    setQuery('')
    
    // Add to recent searches
    setRecentSearches(prev => {
      const updated = [result.title, ...prev.filter(s => s !== result.title)]
      return updated.slice(0, 3)
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-start justify-center pt-32 px-4 animate-fade-in">
      <Card className="w-full max-w-2xl p-0 overflow-hidden animate-scale-in">
        {/* Search Input */}
        <div className="flex items-center gap-3 p-4 border-b border-white/5">
          <Search size={20} className="text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search transactions, pages..."
            className="flex-1 bg-transparent text-white placeholder:text-secondary outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X size={18} className="text-secondary" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {query.trim() ? (
            results.length > 0 ? (
              <div className="p-2">
                {results.map((result) => (
                  <button
                    key={result.id}
                    onClick={() => handleSelect(result)}
                    className="w-full flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg transition-colors group"
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      result.type === 'transaction' ? 'bg-accent-purple/10' : 'bg-accent-blue/10'
                    )}>
                      <result.icon size={18} className={cn(
                        result.type === 'transaction' ? 'text-accent-purple' : 'text-accent-blue'
                      )} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-white group-hover:text-accent-purple transition-colors">
                        {result.title}
                      </p>
                      <p className="text-xs text-secondary">{result.subtitle}</p>
                    </div>
                    <ArrowRight size={16} className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <p className="text-secondary">No results found</p>
              </div>
            )
          ) : (
            <div className="p-4">
              <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-3">
                Recent Searches
              </p>
              <div className="space-y-1">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => setQuery(search)}
                    className="w-full flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg transition-colors group"
                  >
                    <Clock size={16} className="text-secondary" />
                    <span className="text-sm text-white group-hover:text-accent-purple transition-colors">
                      {search}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-3 border-t border-white/5 bg-elevated/50">
          <div className="flex items-center gap-3 text-xs text-secondary">
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded border border-white/20 text-[10px]">↑</kbd>
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded border border-white/20 text-[10px]">↓</kbd>
              <span>Navigate</span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded border border-white/20 text-[10px]">↵</kbd>
              <span>Select</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-secondary">
            <kbd className="px-1.5 py-0.5 bg-white/10 rounded border border-white/20 text-[10px]">ESC</kbd>
            <span>Close</span>
          </div>
        </div>
      </Card>
    </div>
  )
}