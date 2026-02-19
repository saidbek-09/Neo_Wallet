import React, { createContext, useContext, useState, useEffect } from 'react'

const BalanceContext = createContext()

export function useBalance() {
  const context = useContext(BalanceContext)
  if (!context) {
    throw new Error('useBalance must be used within BalanceProvider')
  }
  return context
}

export function BalanceProvider({ children }) {
  const [balance, setBalance] = useState(() => {
    // Load from localStorage
    const saved = localStorage.getItem('userBalance')
    return saved ? parseFloat(saved) : 24562.00
  })

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions')
    return saved ? JSON.parse(saved) : []
  })

  // Save to localStorage when balance changes
  useEffect(() => {
    localStorage.setItem('userBalance', balance.toString())
  }, [balance])

  // Save transactions to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions))
  }, [transactions])

  // Update balance
  const updateBalance = (amount) => {
    setBalance(prev => prev + amount)
  }

  // Add transaction
  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev])
  }

  // Transfer money
  const transfer = (recipient, amount, note = '') => {
    const transaction = {
      id: `TXN${Date.now()}`,
      name: `Transfer to ${recipient}`,
      category: 'Transfer',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      amount: -parseFloat(amount),
      type: 'transfer',
      status: 'completed',
      recipient: recipient,
      note: note,
      icon: recipient.charAt(0).toUpperCase(),
      color: 'from-blue-500 to-cyan-500',
    }

    // Update balance
    updateBalance(-parseFloat(amount))
    
    // Add transaction
    addTransaction(transaction)

    return transaction
  }

  return (
    <BalanceContext.Provider value={{
      balance,
      setBalance,
      updateBalance,
      transactions,
      addTransaction,
      transfer,
    }}>
      {children}
    </BalanceContext.Provider>
  )
}