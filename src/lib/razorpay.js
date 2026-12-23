const SCRIPT = 'https://checkout.razorpay.com/v1/checkout.js';
let loading = null;

function loadScript() {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.onload = resolve;
    script.onerror = () => {
      loading = null; // the next click tries again
      script.remove();
      reject(new Error('The payment page could not be opened. Please try again.'));
    };
    document.head.append(script);
  });
  return loading;
}

/* The API has two forms: most answers have the Razorpay fields in `payment` itself, a new
   hotel or homestay booking has them in payment.razorpay with orderId. */
export function readRazorpay(payment) {
  const isRazorpay = [payment?.provider, payment?.method].includes('razorpay');
  const data = payment?.razorpay ?? payment;
  const orderId = data?.razorpayOrderId ?? data?.orderId;
  return isRazorpay && data?.keyId && orderId ? { ...data, orderId } : null;
}

/* Opens the Razorpay window. payment: the `payment` part of the API answer.
   Gives the ids for the "verify" call, or null when the customer closes the window. */
export async function openRazorpay(payment) {
  const data = readRazorpay(payment);
  if (!data) {
    throw new Error('This booking cannot be paid online now.');
  }
  await loadScript();
  return new Promise((resolve) => {
    new window.Razorpay({
      key: data.keyId,
      order_id: data.orderId,
      amount: data.amount, // in paise
      currency: data.currency,
      name: data.name,
      description: data.description,
      prefill: data.prefill,
      theme: { color: '#04356d' },
      handler: resolve,
      modal: { ondismiss: () => resolve(null) },
    }).open();
  });
}
