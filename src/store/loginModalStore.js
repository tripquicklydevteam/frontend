import { create } from 'zustand';

// Opens the login popup from anywhere: useLoginModal.getState().open({ referral, redirectTo })
export const useLoginModal = create((set) => ({
  isOpen: false,
  referral: '',
  redirectTo: '',
  open: ({ referral = '', redirectTo = '' } = {}) =>
    set({ isOpen: true, referral, redirectTo }),
  close: () => set({ isOpen: false, referral: '', redirectTo: '' }),
}));
