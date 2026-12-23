import { payWithRazorpay } from '@/features/payments';
import apiClient from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/apiEndpoints';
import { profileExtras } from '@/services/storage/profileExtras';
import { saveFile } from '@/utils/saveFile';
import { toCancelCost, toHoliday, toHotel } from '../utils/bookings';
import { toWallet } from '../utils/wallet';

const { auth, account } = API_ENDPOINTS;
const AUTH = { withAuth: true };
export const PAGE_SIZE = 10;

// type: 'holiday' | 'hotel'
const TYPES = {
  holiday: { urls: account.packageBookings, convert: toHoliday },
  hotel: { urls: account.hotelBookings, convert: toHotel },
};

const post = async (url, body = {}) => (await apiClient.post(url, body, AUTH)).data.data;

const toProfile = (customer, phone) => ({
  firstName: customer.firstName ?? '',
  lastName: customer.lastName ?? '',
  email: customer.email ?? '',
  ...profileExtras.get(phone),
});

export const accountApi = {
  getProfile: async (phone) => toProfile(await post(auth.me), phone),

  async saveProfile(phone, { firstName, lastName, email, gender, dob }) {
    const { data } = await apiClient.patch(
      account.profile,
      { firstName, lastName, email },
      AUTH,
    );
    profileExtras.save(phone, { gender, dob });
    return toProfile(data.data, phone);
  },

  getWallet: async () => toWallet(await post(account.wallet)),

  // { active, code, youGet: "₹500", friendGets: "₹250", terms }
  getReferral: () => post(account.referral),

  // One page of the list, newest first
  async getBookings(type, page) {
    const { urls, convert } = TYPES[type];
    const { data } = await apiClient.post(urls.list, { page, pageSize: PAGE_SIZE }, AUTH);
    return { bookings: data.data.map(convert), ...data.meta.pagination };
  },

  async getBooking(type, id) {
    const { urls, convert } = TYPES[type];
    return convert(await post(urls.get, { ref: id }));
  },

  getCancelCost: async (type, id) =>
    toCancelCost(await post(TYPES[type].urls.cancelCost, { ref: id })),

  cancelBooking: ({ type, id }) => post(TYPES[type].urls.cancel(id), { confirm: true }),

  /* Pays with Razorpay. which: "due" or "full" (packages only, a hotel pays the balance).
     false: the customer closed the payment window. */
  async pay({ booking: { type, id, key }, which = 'due' }) {
    const { urls } = TYPES[type];
    const body = type === 'holiday' ? { which } : {};
    const { payment } = await post(urls.pay(id), body);
    return payWithRazorpay({
      payment,
      verifyUrl: urls.verify(key),
      extra: type === 'holiday' ? { orderKey: key } : {},
    });
  },

  async downloadInvoice({ type, id }) {
    try {
      const { data } = await apiClient.post(
        TYPES[type].urls.invoice,
        { ref: id },
        { ...AUTH, responseType: 'blob', headers: { Accept: 'application/pdf' } },
      );
      saveFile(data, `Invoice-${id}.pdf`);
    } catch (error) {
      // the error answer is JSON, but it also comes as a file
      const answer = await error.response?.data?.text?.().then(JSON.parse, () => null);
      throw new Error(answer?.error?.message ?? 'Please try again.', { cause: error });
    }
  },
};
