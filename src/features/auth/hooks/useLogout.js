import { useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '../api/authApi';

export function useLogout() {
  const queryClient = useQueryClient();
  const clearAuth = useAuthStore((state) => state.clearAuth);

  return useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      clearAuth();
      queryClient.removeQueries({ queryKey: ['account'] });
    }
  }, [clearAuth, queryClient]);
}
