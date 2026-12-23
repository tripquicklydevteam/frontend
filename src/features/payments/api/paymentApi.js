import { openRazorpay } from '@/lib/razorpay';
import apiClient from '@/services/api/apiClient';

/* Opens Razorpay and lets the server confirm the payment.
   payment: the `payment` part of the API answer. extra: more fields for the "verify" call.
   true: paid. false: the customer closed the payment window. */
export async function payWithRazorpay({ payment, verifyUrl, extra = {} }) {
  const paid = await openRazorpay(payment);
  if (!paid) return false;
  try {
    await apiClient.post(
      verifyUrl,
      {
        ...extra,
        razorpay_order_id: paid.razorpay_order_id,
        razorpay_payment_id: paid.razorpay_payment_id,
        razorpay_signature: paid.razorpay_signature,
      },
      { withAuth: true },
    );
  } catch (cause) {
    // Razorpay also informs the server itself, so the payment is not lost
    const error = new Error(
      'We are still confirming your payment. Please do not pay again, check My Trips in a few minutes.',
    );
    throw Object.assign(error, { cause, isConfirming: true });
  }
  return true;
}
