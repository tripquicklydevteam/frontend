import { demoProfile } from '@/services/storage/demoProfile';
import { delay } from '@/utils/delay';

/* DEMO: there is no OTP API yet. No SMS is sent and any 4 digits log the user in.
   TODO (API): replace the bodies with calls like
     apiClient.post(API_ENDPOINTS.auth.sendOtp, { phone, referralCode })
   Keep the returned shapes and nothing else has to change. */
export const authApi = {
  // { phone, referralCode } TODO (API): throw an error when the referral code is wrong
  async sendOtp() {
    await delay(600);
  },

  // { phone, otp, referralCode } -> { phone, firstName }
  async verifyOtp({ phone }) {
    await delay(600);
    return { phone, firstName: demoProfile.get(phone).firstName };
  },

  async logout() {
    await delay(0);
  },

  async logoutAllDevices() {
    await delay(300);
  },
};
