import { toYearly, FREQ_LABEL } from '../utils/scaling'

const fmt = n => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2 })}`

export default function TransactionItem({ transaction, onDelete }) {
  const { id, type, description, category, amount, frequency, date } = transaction
  const isIncome = type === 'income'

  const yearlyAmount = frequency !== 'once' ? toYearly(amount, frequency) : null
  const showYearly = yearlyAmount !== null && frequency !== 'yearly'

  return (
    <li className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-3 min-w-0">
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${isIncome ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {category}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-800 truncate">{description}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-400">{date}</span>
            <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
              {FREQ_LABEL[frequency]}
            </span>
            {showYearly && (
              <span className="text-xs text-gray-400">
                ~{fmt(yearlyAmount)}/yr
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0 ml-3">
        <div className="text-right">
          <p className={`font-semibold text-sm ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
            {isIncome ? '+' : '-'}{fmt(amount)}
          </p>
          <p className="text-xs text-gray-400">per {frequency === 'once' ? 'transaction' : frequency}</p>
        </div>
        <button
          onClick={() => onDelete(id)}
          aria-label="Delete transaction"
          className="text-gray-300 hover:text-red-500 transition-colors text-lg leading-none font-bold"
        >
          ×
        </button>
      </div>
    </li>
  )
}
