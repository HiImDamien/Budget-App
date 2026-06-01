export default function SummaryCard({ label, amount, color }) {
  const colorMap = {
    green: 'bg-green-50 border-green-200 text-green-700',
    red: 'bg-red-50 border-red-200 text-red-700',
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    orange: 'bg-orange-50 border-orange-200 text-orange-700',
  }

  const isNegative = amount < 0
  const displayColor = color === 'blue' && isNegative ? 'orange' : color

  return (
    <div className={`rounded-xl border-2 p-4 flex flex-col gap-1 ${colorMap[displayColor]}`}>
      <span className="text-sm font-medium uppercase tracking-wide opacity-70">{label}</span>
      <span className="text-2xl font-bold">
        {isNegative ? '-' : ''}${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
      </span>
    </div>
  )
}
