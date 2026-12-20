import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const AUTH_STORAGE_KEY = 'tq-auth';

// user: { phone, firstName }. Kept in localStorage, so the login stays after a reload.
// TODO (API): when the backend uses a login cookie, call authApi.me() on start instead.
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: Boolean(user) }),
      updateUser: (changes) => set((state) => ({ user: { ...state.user, ...changes } })),
      clearAuth: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: AUTH_STORAGE_KEY },
  ),
);
