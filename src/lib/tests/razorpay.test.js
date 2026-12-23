import { describe, expect, it } from 'vitest';
import { readRazorpay } from '../razorpay';

describe('readRazorpay', () => {
  it('reads both forms of the API', () => {
    const fields = { keyId: 'k', amount: 882000 };
    const flat = { provider: 'razorpay', razorpayOrderId: 'o1', ...fields };
    // a new hotel booking: the outer amount is in rupees, the inner one in paise
    const nested = {
      method: 'razorpay',
      amount: 8820,
      razorpay: { orderId: 'o2', ...fields },
    };
    expect(readRazorpay(flat)).toMatchObject({ orderId: 'o1', amount: 882000 });
    expect(readRazorpay(nested)).toMatchObject({ orderId: 'o2', amount: 882000 });
  });

  it('is null for other payment methods and incomplete answers', () => {
    expect(readRazorpay({ method: 'pay_at_hotel', required: false })).toBeNull();
    expect(readRazorpay({ method: 'razorpay' })).toBeNull();
    expect(readRazorpay(null)).toBeNull();
  });
});
