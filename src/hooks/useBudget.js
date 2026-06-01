import { useState, useEffect } from 'react'
import { scaleToView } from '../utils/scaling'

const STORAGE_KEY = 'budget-app-transactions'

export function useBudget() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      // backfill frequency for any transactions saved before this feature
      return stored ? JSON.parse(stored).map(t => ({ frequency: 'monthly', ...t })) : []
    } catch {
      return []
    }
  })

  const [viewPeriod, setViewPeriod] = useState('monthly')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + scaleToView(t.amount, t.frequency, viewPeriod), 0)

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + scaleToView(t.amount, t.frequency, viewPeriod), 0)

  const balance = totalIncome - totalExpenses

  function addTransaction(transaction) {
    setTransactions(prev => [
      { ...transaction, id: crypto.randomUUID(), date: new Date().toISOString().split('T')[0] },
      ...prev,
    ])
  }

  function deleteTransaction(id) {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }

  return {
    transactions, totalIncome, totalExpenses, balance,
    viewPeriod, setViewPeriod,
    addTransaction, deleteTransaction,
  }
}
