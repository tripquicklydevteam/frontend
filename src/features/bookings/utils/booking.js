// The dates that can be booked online now. Empty: only by enquiry.
export const getBookingDates = ({ pricing }) =>
  pricing?.purchasable ? (pricing.travelDate?.dates ?? []) : [];

// How many persons one booking can have. A travel date can have its own rule.
export function getPersonLimits({ pricing, package_data: data }, travelDate) {
  const own = data?.travel_dates?.find(({ date }) => date === travelDate);
  const min = own?.min_persons ?? pricing?.persons?.min ?? 1;
  const max = own?.max_persons ?? pricing?.persons?.max ?? 20;
  return { min, max: Math.max(min, own?.seats > 0 ? Math.min(max, own.seats) : max) };
}

// TQ Coins that can be used for this total (rules of the wallet)
export function getUsableCoins(wallet, total, rule = 'canUseForPackages') {
  if (!wallet?.[rule] || !(wallet.balance > 0) || !(total > 0)) return 0;
  const limit = (total * (wallet.maxUsePercent ?? 100)) / 100;
  return Math.floor(Math.min(wallet.balance, limit) * 100) / 100;
}

// Form + choices -> body of the checkout call
export function toCheckout({ form, phone, method, payInFull, coins, hasTerms }) {
  const { firstName, lastName, email, travellers, note } = form;
  return {
    billing: {
      firstName,
      lastName,
      phone: `+91${phone}`,
      ...(email && { email }),
    },
    ...(travellers.length > 0 && {
      travellers: travellers.map(({ name, age, gender }) => ({
        name,
        age: Number(age),
        gender,
      })),
    }),
    paymentMethod: method,
    payInFull,
    ...(coins > 0 && { wallet: { amount: coins } }),
    ...(note && { customerNote: note }),
    ...(hasTerms && { acceptTerms: true }),
  };
}
