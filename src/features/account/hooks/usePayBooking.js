import { toast } from '@/store/toastStore';
import { usePay } from '../api/accountQueries';

// payBooking(which) opens the payment window and tells the customer how it went
export function usePayBooking(booking) {
  const pay = usePay();
  const payBooking = (which) =>
    pay.mutate(
      { booking, which },
      {
        onSuccess: (isPaid) => {
          toast(
            isPaid ? 'Payment received. Thank you!' : 'The payment was not completed.',
          );
          document.getElementById(booking.id)?.focus({ preventScroll: true });
        },
        onError: (error) =>
          toast(error.isConfirming ? error.message : `Payment failed. ${error.message}`),
      },
    );
  return { payBooking, isPaying: pay.isPending };
}
