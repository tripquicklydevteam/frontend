// Gender and date of birth: the profile API has no fields for them yet, so they are kept in
// this browser only (the form says so). TODO (API): move them into accountApi.saveProfile.
const key = (phone) => `tq-profile-${phone}`;

export const profileExtras = {
  get(phone) {
    try {
      const { gender = '', dob = '' } =
        JSON.parse(localStorage.getItem(key(phone))) ?? {};
      return { gender, dob };
    } catch {
      return { gender: '', dob: '' };
    }
  },
  save: (phone, { gender, dob }) =>
    localStorage.setItem(key(phone), JSON.stringify({ gender, dob })),
};
