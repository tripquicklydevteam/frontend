import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/store/authStore';
import { accountApi } from './accountApi';

const usePhone = () => useAuthStore((state) => state.user?.phone);

// All keys start with ['account', phone], so nothing of one user is shown to another
function useAccountQuery(name, queryFn) {
  const phone = usePhone();
  return useQuery({
    queryKey: ['account', phone, name],
    queryFn: () => queryFn(phone),
    enabled: Boolean(phone),
  });
}

export const useProfile = () => useAccountQuery('profile', accountApi.getProfile);
export const useWallet = () => useAccountQuery('wallet', accountApi.getWallet);
export const useReferral = () => useAccountQuery('referral', accountApi.getReferral);
export const useBookings = () => useAccountQuery('bookings', accountApi.getBookings);

export function useSaveProfile() {
  const phone = usePhone();
  const queryClient = useQueryClient();
  const updateUser = useAuthStore((state) => state.updateUser);
  return useMutation({
    mutationFn: (profile) => accountApi.saveProfile(phone, profile),
    onSuccess: (profile) => {
      queryClient.setQueryData(['account', phone, 'profile'], profile);
      updateUser({ firstName: profile.firstName }); // shown in the header
    },
  });
}

function useBookingMutation(mutationFn) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['account'] }),
  });
}

export const usePayPart = () => useBookingMutation(accountApi.payPart);
export const useCancelBooking = () => useBookingMutation(accountApi.cancelBooking);
