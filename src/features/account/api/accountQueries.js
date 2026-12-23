import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useAuthStore } from '@/store/authStore';
import { accountApi } from './accountApi';

const usePhone = () => useAuthStore((state) => state.user?.phone);

// All keys start with ['account', phone], so nothing of one user is shown to another
function useAccountQuery(name, queryFn) {
  const phone = usePhone();
  return useQuery({
    queryKey: ['account', phone, ...[name].flat()],
    queryFn: () => queryFn(phone),
    enabled: Boolean(phone),
  });
}

export const useProfile = () => useAccountQuery('profile', accountApi.getProfile);
export const useWallet = () => useAccountQuery('wallet', accountApi.getWallet);
export const useReferral = () => useAccountQuery('referral', accountApi.getReferral);

// type: 'holiday' | 'hotel'
export const useBooking = (type, id) =>
  useAccountQuery(['booking', type, id], () => accountApi.getBooking(type, id));

export function useBookings(type) {
  const phone = usePhone();
  return useInfiniteQuery({
    queryKey: ['account', phone, 'bookings', type],
    queryFn: ({ pageParam }) => accountApi.getBookings(type, pageParam),
    initialPageParam: 1,
    getNextPageParam: ({ page, pageCount }) => (page < pageCount ? page + 1 : undefined),
    enabled: Boolean(phone),
  });
}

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

// Bookings and wallet are loaded again, also after an error: the server may have done it
function useBookingMutation(mutationFn) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['account'] }),
  });
}

export const usePay = () => useBookingMutation(accountApi.pay);
export const useCancelBooking = () => useBookingMutation(accountApi.cancelBooking);
export const useInvoice = () => useMutation({ mutationFn: accountApi.downloadInvoice });
