// Same payment policy for tours and hotels (also used by the part payments in My Trips)
export const PAYMENT_POLICY = [
  [
    '1st Payment:',
    'At the time of booking 25% amount (Flight & AC Train ticket charges extra).',
  ],
  ['2nd Payment:', 'Before 60 days (2 months) 25% amount (Total 50% payment done).'],
  ['3rd Payment:', 'Before 30 days (1 month) 25% amount (Total 75% payment done).'],
  ['4th Payment:', 'Before 7 days 25% amount (Full payment).'],
];

export const CANCELLATION_POLICY = [
  'Before 30 days cancellation charge 0% (Train & Flight ticket cancellation charge applicable).',
  'Before 16-30 days cancellation charge 25%.',
  'Before 8-15 days cancellation charge 50%.',
  'Before 4-7 days cancellation charge 75%.',
  'Before 3 days cancellation charge 100%.',
];
