import { useBudget } from './hooks/useBudget'
import { PERIOD_LABEL } from './utils/scaling'
import SummaryCard from './components/SummaryCard'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import BudgetChart from './components/BudgetChart'

const PERIODS = ['weekly', 'monthly', 'yearly']

export default function App() {
  const {
    transactions, totalIncome, totalExpenses, balance,
    viewPeriod, setViewPeriod,
    addTransaction, deleteTransaction,
  } = useBudget()

  const periodLabel = PERIOD_LABEL[viewPeriod]

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">

        <header className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">Budget Tracker</h1>
          <p className="text-gray-500 text-sm mt-1">Track your income and expenses</p>
        </header>

        {/* Period toggle */}
        <div className="flex bg-gray-200 rounded-xl p-1 w-fit mx-auto gap-1">
          {PERIODS.map(p => (
            <button
              key={p}
              onClick={() => setViewPeriod(p)}
              className={`px-5 py-1.5 rounded-lg text-sm font-semibold transition-all capitalize ${
                viewPeriod === p
                  ? 'bg-white shadow text-gray-800'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {PERIOD_LABEL[p]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          <SummaryCard label={`${periodLabel} Income`} amount={totalIncome} color="green" />
          <SummaryCard label={`${periodLabel} Expenses`} amount={totalExpenses} color="red" />
          <SummaryCard label={`${periodLabel} Balance`} amount={balance} color="blue" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <TransactionForm type="income" onAdd={addTransaction} />
          <TransactionForm type="expense" onAdd={addTransaction} />
        </div>

        <BudgetChart transactions={transactions} viewPeriod={viewPeriod} />

        <TransactionList transactions={transactions} onDelete={deleteTransaction} />

      </div>
    </div>
  )
}
