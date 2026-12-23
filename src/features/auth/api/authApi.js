import apiClient from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/apiEndpoints';
import { cleanPhone } from '@/utils/phone';
import { formatReferral } from '../constants';

const { auth, referrals } = API_ENDPOINTS;

const post = async (url, body = {}, config) =>
  (await apiClient.post(url, body, config)).data.data;

const toUser = ({ phone, firstName }) => ({
  phone: cleanPhone(phone),
  firstName: firstName ?? '',
});

const toSession = ({ customer, accessToken, refreshToken }) => ({
  user: toUser(customer),
  accessToken,
  refreshToken,
});

/* One popup for old and new customers, but the API has two calls and does not tell which
   one a number needs: "login" only sends an SMS to a number with an account, "register"
   only to a new number. So both are called, and the customer gets one SMS. */
export const authApi = {
  // { phone, referralCode } -> { codeLength, resendIn }, or { session } when the server
  // is set to log new numbers in without a code
  async sendOtp({ phone, referralCode }) {
    if (referralCode) {
      await post(referrals.validate, { code: formatReferral(referralCode), phone });
    }
    const sent = await post(auth.loginOtp, { phone });
    try {
      const registered = await post(auth.register, { phone });
      if (registered.accessToken) return { session: toSession(registered) };
    } catch (error) {
      // 409: has an account, 429: a code was sent just now. The login SMS is on its way.
      if (![409, 429].includes(error.response?.status)) throw error;
    }
    return { codeLength: sent.codeLength, resendIn: sent.resendIn };
  },

  // { phone, otp } -> { user, accessToken, refreshToken }
  async verifyOtp({ phone, otp }) {
    const body = { phone, code: otp };
    try {
      return toSession(await post(auth.loginVerify, body));
    } catch (error) {
      const status = error.response?.status;
      if (!(status >= 400 && status < 500) || status === 429) throw error;
      // not a login code: maybe the code of a new number
      try {
        return toSession(await post(auth.registerVerify, body));
      } catch (failure) {
        throw failure.response?.status === 429 ? failure : error;
      }
    }
  },

  // The friend's code, after the login (new customers only)
  applyReferral: (code) =>
    post(auth.applyReferral, { code: formatReferral(code) }, { withAuth: true }),

  me: async () => toUser(await post(auth.me, {}, { withAuth: true })),

  // all: on every device
  logout: ({ all = false } = {}) =>
    post(auth.logout, { all }, { withAuth: true, timeout: 8000 }),
};
