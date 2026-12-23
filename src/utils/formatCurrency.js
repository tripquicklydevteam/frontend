export function formatCurrency(amount, currency = 'INR', locale = 'en-IN') {
  const value = Number(amount);
  if (!Number.isFinite(value)) return '—';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

// For bookings and payments: with paise, but only when there are any
export const money = (amount) =>
  Number.isInteger(Number(amount))
    ? formatCurrency(amount)
    : `₹${Number(amount).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
