import { describe, expect, it } from 'vitest';
import {
  getBookingDates,
  getPersonLimits,
  getUsableCoins,
  toCheckout,
} from '../utils/booking';

const item = {
  pricing: {
    purchasable: true,
    travelDate: { dates: ['2027-04-15'] },
    persons: { min: 1, max: 12 },
  },
  package_data: { travel_dates: [{ date: '2027-04-15', seats: 8, min_persons: 3 }] },
};

describe('booking', () => {
  it('only gives dates of a tour that can be booked online', () => {
    expect(getBookingDates(item)).toEqual(['2027-04-15']);
    expect(getBookingDates({ pricing: { ...item.pricing, purchasable: false } })).toEqual(
      [],
    );
    expect(getBookingDates({})).toEqual([]);
  });

  it('uses the rule of the travel date before the rule of the tour', () => {
    expect(getPersonLimits(item, '2027-04-15')).toEqual({ min: 3, max: 8 });
    expect(getPersonLimits(item, '2027-05-01')).toEqual({ min: 1, max: 12 });
  });

  it('never uses more coins than the balance or the wallet rule allows', () => {
    const wallet = { balance: 5000, canUseForPackages: true, maxUsePercent: 50 };
    expect(getUsableCoins(wallet, 59000)).toBe(5000);
    expect(getUsableCoins(wallet, 6000)).toBe(3000);
    expect(getUsableCoins({ ...wallet, canUseForPackages: false }, 6000)).toBe(0);
    expect(getUsableCoins(undefined, 6000)).toBe(0);
  });

  it('sends only what is filled in', () => {
    const form = { firstName: 'Ravi', lastName: '', email: '', travellers: [], note: '' };
    const body = toCheckout({
      form,
      phone: '9876543210',
      method: 'pay_at_office',
      payInFull: false,
      coins: 0,
      hasTerms: false,
    });
    expect(body).toEqual({
      billing: { firstName: 'Ravi', lastName: '', phone: '+919876543210' },
      paymentMethod: 'pay_at_office',
      payInFull: false,
    });
  });
});
