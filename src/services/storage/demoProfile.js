// DEMO ONLY: keeps the saved profile in this browser until the profile API is ready.
// Used by features/auth (first name after login) and features/account. Delete it later.
const key = (phone) => `tq-profile-${phone}`;

const EMPTY = { firstName: '', lastName: '', gender: '', dob: '', email: '' };

export const demoProfile = {
  get(phone) {
    try {
      return { ...EMPTY, ...JSON.parse(localStorage.getItem(key(phone))) };
    } catch {
      return EMPTY;
    }
  },
  save: (phone, profile) => localStorage.setItem(key(phone), JSON.stringify(profile)),
  remove: (phone) => localStorage.removeItem(key(phone)),
};
