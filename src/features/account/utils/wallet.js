/* Wallet answer -> { balance, earned, used, history }. The API gives no totals, so they are
   added up from the statement. If that does not explain the balance, the statement is not
   complete and the totals are left out (null). */
export function toWallet(data) {
  const history = (data.transactions ?? []).map((entry) => ({
    id: entry.id,
    type: entry.type === 'credit' ? 'credit' : 'debit',
    coins: Math.abs(entry.amount),
    date: entry.at,
    title: entry.label,
    detail: entry.reason ?? '',
  }));
  const sum = (type) =>
    history.reduce((total, e) => (e.type === type ? total + e.coins : total), 0);
  const balance = data.balance ?? 0;
  const [earned, used] = [sum('credit'), sum('debit')];
  const isComplete = Math.abs(earned - used - balance) < 0.01;
  return {
    balance,
    earned: isComplete ? earned : null,
    used: isComplete ? used : null,
    history,
    canUseForPackages: data.status !== 'blocked' && data.rules?.useForPackages === true,
    canUseForHotels: data.status !== 'blocked' && data.rules?.useForHotels === true,
    maxUsePercent: data.rules?.maxUsePercent ?? 100,
  };
}
