import { useState } from 'react'

const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Gift', 'Other']
const EXPENSE_CATEGORIES = ['Housing', 'Food', 'Transport', 'Health', 'Entertainment', 'Shopping', 'Utilities', 'Other']

const INCOME_FREQUENCIES = [
  { value: 'weekly',  label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly',  label: 'Yearly' },
]
const EXPENSE_FREQUENCIES = [
  { value: 'once',    label: 'One-time' },
  { value: 'weekly',  label: 'Weekly (recurring)' },
  { value: 'monthly', label: 'Monthly (recurring)' },
  { value: 'yearly',  label: 'Yearly (recurring)' },
]

export default function TransactionForm({ type, onAdd }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [frequency, setFrequency] = useState(type === 'income' ? 'yearly' : 'monthly')

  const isIncome = type === 'income'
  const categories = isIncome ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
  const frequencies = isIncome ? INCOME_FREQUENCIES : EXPENSE_FREQUENCIES

  function handleSubmit(e) {
    e.preventDefault()
    const parsed = parseFloat(amount)
    if (!description.trim() || isNaN(parsed) || parsed <= 0 || !category) return
    onAdd({ type, description: description.trim(), amount: parsed, category, frequency })
    setDescription('')
    setAmount('')
    setCategory('')
    setFrequency(type === 'income' ? 'yearly' : 'monthly')
  }

  const accentBorder = isIncome ? 'border-green-400 focus:ring-green-300' : 'border-red-400 focus:ring-red-300'
  const btnColor = isIncome
    ? 'bg-green-600 hover:bg-green-700 focus:ring-green-400'
    : 'bg-red-600 hover:bg-red-700 focus:ring-red-400'

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-5 flex flex-col gap-3">
      <h2 className={`font-semibold text-lg ${isIncome ? 'text-green-700' : 'text-red-700'}`}>
        {isIncome ? '+ Add Income' : '− Add Expense'}
      </h2>

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        className={`border-2 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 ${accentBorder}`}
      />

      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
        className={`border-2 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 bg-white ${accentBorder}`}
      >
        <option value="">Select category…</option>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>

      <select
        value={frequency}
        onChange={e => setFrequency(e.target.value)}
        className={`border-2 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 bg-white ${accentBorder}`}
      >
        {frequencies.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
      </select>

      <input
        type="number"
        placeholder={`Amount per ${frequency === 'once' ? 'transaction' : frequency} ($)`}
        value={amount}
        min="0.01"
        step="0.01"
        onChange={e => setAmount(e.target.value)}
        className={`border-2 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 ${accentBorder}`}
      />

      <button
        type="submit"
        className={`text-white font-semibold py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 ${btnColor}`}
      >
        Add {isIncome ? 'Income' : 'Expense'}
      </button>
    </form>
  )
}
