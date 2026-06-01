export function toYearly(amount, frequency) {
  switch (frequency) {
    case 'weekly':  return amount * 52
    case 'monthly': return amount * 12
    case 'yearly':  return amount
    default:        return amount  // 'once' — face value
  }
}

export function scaleToView(amount, frequency, viewPeriod) {
  if (frequency === 'once') return amount
  const yearly = toYearly(amount, frequency)
  switch (viewPeriod) {
    case 'weekly':  return yearly / 52
    case 'monthly': return yearly / 12
    case 'yearly':  return yearly
    default:        return yearly / 12
  }
}

export const FREQ_LABEL = {
  once:    'one-time',
  weekly:  'weekly',
  monthly: 'monthly',
  yearly:  'yearly',
}

export const PERIOD_LABEL = {
  weekly:  'Weekly',
  monthly: 'Monthly',
  yearly:  'Yearly',
}
