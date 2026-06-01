import TransactionItem from './TransactionItem'

export default function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-center text-gray-400 text-sm">
        No transactions yet. Add income or an expense above.
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <h2 className="px-5 py-3 font-semibold text-gray-700 border-b text-sm uppercase tracking-wide">
        Transactions
      </h2>
      <ul className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
        {transactions.map(t => (
          <TransactionItem key={t.id} transaction={t} onDelete={onDelete} />
        ))}
      </ul>
    </div>
  )
}
