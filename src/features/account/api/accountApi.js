import { demoProfile } from '@/services/storage/demoProfile';
import { delay } from '@/utils/delay';
import { SAMPLE_BOOKINGS } from '../data/sampleBookings';
import { SAMPLE_COIN_HISTORY } from '../data/sampleWallet';
import { paidAmount } from '../utils/bookings';
import { demoReferralCode } from '../utils/referralCode';

/* DEMO: there are no account APIs yet. Bookings and coins are samples kept in memory (a page
   reload brings them back), the profile is kept in this browser.
   TODO (API): replace the bodies with apiClient calls and keep the returned shapes. */
let bookings = SAMPLE_BOOKINGS;
let coinHistory = SAMPLE_COIN_HISTORY;

const updateBooking = (type, id, change) => {
  bookings = {
    ...bookings,
    [type]: bookings[type].map((item) =>
      item.id === id ? { ...item, ...change(item) } : item,
    ),
  };
};

export const accountApi = {
  // GET /profile
  async getProfile(phone) {
    return demoProfile.get(phone);
  },

  // PUT /profile
  async saveProfile(phone, profile) {
    await delay(500);
    demoProfile.save(phone, profile);
    return profile;
  },

  // GET /wallet -> { balance, earned, used, history } (newest first)
  async getWallet() {
    const sum = (type) =>
      coinHistory
        .filter((e) => e.type === type)
        .reduce((total, { coins }) => total + coins, 0);
    const earned = sum('credit');
    const used = sum('debit');
    return { balance: earned - used, earned, used, history: coinHistory };
  },

  // GET /referral -> { code, reward }
  async getReferral(phone) {
    return { code: demoReferralCode(phone), reward: 200 };
  },

  // GET /bookings -> { holiday: [], hotel: [] }
  async getBookings() {
    return bookings;
  },

  // POST /bookings/:id/pay { part }. The real one opens the payment gateway first.
  async payPart({ id, part }) {
    await delay(500);
    const payment = {
      paidOn: new Date().toISOString(),
      txn: `TQTXN${String(Date.now()).slice(-7)}`,
      mode: 'UPI',
    };
    updateBooking('holiday', id, ({ payments }) => ({
      payments: payments.map((old, i) => (i === part ? payment : old)),
    }));
  },

  // POST /bookings/:id/cancel. The server works out the TQ Coin amount (cancellation policy).
  async cancelBooking({ type, id }) {
    await delay(500);
    const now = new Date().toISOString();
    const booking = bookings[type].find((item) => item.id === id);
    const coins = type === 'holiday' ? paidAmount(booking) : booking.amount;
    updateBooking(type, id, () => ({ status: 'cancelled', cancelledOn: now }));
    coinHistory = [
      {
        id: `TQC-${id}`,
        type: 'credit',
        coins,
        date: now,
        title: 'Booking cancelled - amount credited',
        detail: `${booking.name} - Booking ID ${id}`,
      },
      ...coinHistory,
    ];
    return { coins };
  },

  // POST /account/delete/otp
  async sendDeleteOtp() {
    await delay(400);
  },

  // POST /account/delete { otp }. Demo: any 4 digits are accepted.
  async deleteAccount(phone) {
    await delay(600);
    demoProfile.remove(phone);
  },
};
