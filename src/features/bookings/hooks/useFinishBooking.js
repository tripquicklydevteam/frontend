import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { payWithRazorpay } from '@/features/payments';

/* The booking exists on the server now: take the payment when one is needed, then always go
   to the last page, also without a payment.
   summary: { number, rows, total, dueNow } for BookedPage */
export function useFinishBooking() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return async ({ payment, verifyUrl, extra, summary }) => {
    let outcome = 'booked';
    const isRazorpay = (payment?.provider ?? payment?.method) === 'razorpay';
    if (isRazorpay && payment.required !== false) {
      try {
        const isPaid = await payWithRazorpay({ payment, verifyUrl, extra });
        outcome = isPaid ? 'paid' : 'unpaid';
      } catch (problem) {
        outcome = problem.isConfirming ? 'confirming' : 'unpaid';
      }
    }
    queryClient.invalidateQueries({ queryKey: ['account'] });
    navigate(ROUTES.booked, {
      replace: true,
      state: {
        booking: { ...summary, outcome, instructions: payment?.instructions ?? null },
      },
    });
  };
}
