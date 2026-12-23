import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const AUTH_STORAGE_KEY = 'tq-auth';

const LOGGED_OUT = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
};

// user: { phone, firstName }. Kept in localStorage, so the login stays after a reload.
export const useAuthStore = create(
  persist(
    (set) => ({
      ...LOGGED_OUT,
      setSession: ({ user, accessToken, refreshToken }) =>
        set({ user, accessToken, refreshToken, isAuthenticated: true }),
      // not after a logout that happened in the meantime
      setTokens: ({ accessToken, refreshToken }) =>
        set((state) => (state.isAuthenticated ? { accessToken, refreshToken } : {})),
      updateUser: (changes) => set((state) => ({ user: { ...state.user, ...changes } })),
      clearAuth: () => set(LOGGED_OUT),
    }),
    {
      name: AUTH_STORAGE_KEY,
      version: 1,
      // version 0 was the demo login without tokens: those users log in again
      migrate: () => LOGGED_OUT,
    },
  ),
);
