import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Tooltip as PieTooltip,
} from 'recharts'
import { scaleToView } from '../utils/scaling'

const PIE_COLORS = ['#ef4444', '#f97316', '#eab308', '#8b5cf6', '#06b6d4', '#ec4899', '#14b8a6', '#f59e0b']

const fmt = v => `$${v.toLocaleString('en-US', { minimumFractionDigits: 2 })}`

function CustomPieLabel({ cx, cy, midAngle, innerRadius, outerRadius, name, percent }) {
  if (percent < 0.05) return null
  const RADIAN = Math.PI / 180
  const r = innerRadius + (outerRadius - innerRadius) * 0.55
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {name}
    </text>
  )
}

export default function BudgetChart({ transactions, viewPeriod }) {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((s, t) => s + scaleToView(t.amount, t.frequency, viewPeriod), 0)

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((s, t) => s + scaleToView(t.amount, t.frequency, viewPeriod), 0)

  const expenseByCategory = {}
  for (const t of transactions.filter(t => t.type === 'expense')) {
    const scaled = scaleToView(t.amount, t.frequency, viewPeriod)
    expenseByCategory[t.category] = (expenseByCategory[t.category] || 0) + scaled
  }
  const pieData = Object.entries(expenseByCategory).map(([name, value]) => ({ name, value }))

  const barData = [
    { label: 'Income', amount: totalIncome },
    { label: 'Expenses', amount: totalExpenses },
  ]

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-center text-gray-400 text-sm">
        Charts will appear once you add transactions.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4">

      <div className="bg-white rounded-xl shadow p-5">
        <h2 className="font-semibold text-gray-700 text-sm uppercase tracking-wide mb-4">
          Income vs Expenses
        </h2>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={barData} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="label" tick={{ fontSize: 13 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `$${v}`} />
            <Tooltip formatter={fmt} />
            <Bar dataKey="amount" radius={[6, 6, 0, 0]} isAnimationActive>
              <Cell fill="#22c55e" />
              <Cell fill="#ef4444" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl shadow p-5">
        <h2 className="font-semibold text-gray-700 text-sm uppercase tracking-wide mb-4">
          Expenses by Category
        </h2>
        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                labelLine={false}
                label={CustomPieLabel}
                isAnimationActive
                animationBegin={0}
                animationDuration={600}
                animationEasing="ease-out"
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <PieTooltip formatter={fmt} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-60 flex items-center justify-center text-gray-400 text-sm">
            Add expenses to see the breakdown.
          </div>
        )}
      </div>

    </div>
  )
}
