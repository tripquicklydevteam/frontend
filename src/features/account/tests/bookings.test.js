import { addDays } from 'date-fns';
import { describe, expect, it } from 'vitest';
import { toISODate } from '@/utils/date';
import { money } from '@/utils/formatCurrency';
import { bookingBadge, toCancelCost, toHoliday, toHotel } from '../utils/bookings';
import { toWallet } from '../utils/wallet';

const inDays = (days) => toISODate(addDays(new Date(), days));

const order = (payments, more) => ({
  number: 'TQ-1037',
  key: 'wc_order_1',
  status: 'partially-paid',
  statusLabel: 'Partly paid',
  createdAt: '2026-12-16T14:59:26.000Z',
  totals: { total: 40000, refunded: 0 },
  items: [{ type: 'group-package', name: 'Kashmir', quantity: 2 }],
  payments: {
    travelDate: inDays(70),
    paid: 10000,
    balance: 30000,
    dueNow: 0,
    next: { amount: 10000 },
    canPayOnline: true,
    installments: [
      { no: 1, label: '1st', dueDate: inDays(-5), amount: 10000, paid: 10000 },
      { no: 2, label: '2nd', dueDate: inDays(10), amount: 10000, paid: 0 },
      { no: 3, label: '3rd', dueDate: inDays(40), amount: 20000, paid: 0 },
    ],
    ...payments,
  },
  cancellation: { canCancel: true },
  invoice: { available: true },
  ...more,
});

describe('holiday bookings', () => {
  it('puts the Pay button on the next instalment', () => {
    const { parts, payNow, guests, canPay } = toHoliday(order());
    expect(parts.map(({ state }) => state)).toEqual(['paid', 'due', 'upcoming']);
    expect(parts.map(({ isNext }) => isNext)).toEqual([false, true, false]);
    expect({ payNow, guests, canPay }).toEqual({
      payNow: 10000,
      guests: '2 Travellers',
      canPay: true,
    });
  });

  it('asks for everything that is due now, never more than the balance', () => {
    expect(toHoliday(order({ dueNow: 20000 })).payNow).toBe(20000);
    expect(toHoliday(order({ next: null, balance: 700 })).payNow).toBe(700);
  });

  it('shows one row when there are no instalments', () => {
    const { parts } = toHoliday(order({ installments: [], paid: 40000, balance: 0 }));
    expect(parts).toMatchObject([
      { label: 'Full payment', amount: 40000, state: 'paid' },
    ]);
  });

  it('knows a cancelled booking and its refund', () => {
    const { cancelled } = toHoliday(
      order(
        {},
        {
          status: 'cancelled',
          cancellation: { at: '2026-12-16T15:00:00Z', refund: 7500, refundTo: 'wallet' },
        },
      ),
    );
    expect(cancelled).toMatchObject({ refund: 7500, toWallet: true });
  });

  it('works with a list item, before the details are loaded', () => {
    const booking = toHoliday({
      number: 'TQ-1',
      status: 'on-hold',
      total: 500,
      amountPaid: 100,
    });
    expect(booking).toMatchObject({ hasDetails: false, balance: 400 });
  });
});

describe('bookingBadge', () => {
  const booking = { type: 'holiday', status: 'processing', statusLabel: 'Processing' };
  it('tells the state of the booking', () => {
    const text = (more) => bookingBadge({ ...booking, start: inDays(5), ...more }).text;
    expect(text({ balance: 0 })).toBe('Fully paid');
    expect(text({ balance: 5 })).toBe('Processing');
    expect(text({ balance: 0, start: inDays(-5) })).toBe('Trip completed');
    expect(text({ status: 'cancelled', statusLabel: 'Cancelled' })).toBe('Cancelled');
  });
});

it('reads the hotel names for fee and balance', () => {
  expect(toCancelCost({ canCancel: true, paid: 100, fee: 25, refund: 75 })).toMatchObject(
    {
      charge: 25,
      refund: 75,
    },
  );
  const hotel = toHotel({ hotel: { name: 'A' }, total: 100, amountPaid: 40, nights: 1 });
  expect(hotel.balance).toBe(60);
});

it('shows paise only when there are any', () => {
  expect(money(16650)).toBe('₹16,650');
  expect(money(1585.5)).toBe('₹1,585.50');
});

describe('toWallet', () => {
  const entry = (type, amount) => ({ id: amount, type, amount, label: 'x' });
  it('adds up the statement', () => {
    const transactions = [entry('credit', 5000), entry('debit', 1200)];
    expect(toWallet({ balance: 3800, transactions })).toMatchObject({
      earned: 5000,
      used: 1200,
    });
  });
  it('gives no totals when the statement is not complete', () => {
    expect(toWallet({ balance: 9000, transactions: [] }).earned).toBeNull();
  });
});
