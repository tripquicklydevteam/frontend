const version = import.meta.env.VITE_API_VERSION || 'v1';

const bookingUrls = (name) => {
  const base = `/${version}/customer/me/${name}`;
  return {
    list: `${base}/list`,
    get: `${base}/get`,
    cancelCost: `${base}/cancellation`,
    invoice: `${base}/invoice`,
    cancel: (id) => `${base}/${id}/cancel`,
    pay: (id) => `${base}/${id}/pay`,
  };
};

export const API_ENDPOINTS = {
  auth: {
    loginOtp: `/${version}/customer/login/otp`,
    loginVerify: `/${version}/customer/login/verify`,
    register: `/${version}/customer/register`,
    registerVerify: `/${version}/customer/register/verify`,
    refresh: `/${version}/customer/token/refresh`,
    logout: `/${version}/customer/logout`,
    me: `/${version}/customer/me/get`,
    applyReferral: `/${version}/customer/me/referral/apply`,
  },
  // the signed-in customer
  account: {
    profile: `/${version}/customer/me`,
    wallet: `/${version}/customer/me/wallet/get`,
    referral: `/${version}/customer/me/referral/get`,
    packageBookings: {
      ...bookingUrls('package-bookings'),
      verify: () => `/${version}/store/payments/razorpay/verify`,
    },
    hotelBookings: {
      ...bookingUrls('hotel-bookings'),
      verify: (key) => `/${version}/hotels/bookings/${key}/razorpay/verify`,
    },
  },
  store: {
    info: `/${version}/store/info/get`,
    checkout: `/${version}/store/checkout`,
    verify: `/${version}/store/payments/razorpay/verify`,
    cart: {
      create: `/${version}/store/cart`,
      items: `/${version}/store/cart/items`,
      item: (key) => `/${version}/store/cart/items/${key}`,
      coupons: `/${version}/store/cart/coupons`,
      coupon: (code) => `/${version}/store/cart/coupons/${encodeURIComponent(code)}`,
    },
  },
  // hotels, homestays and villas
  hotels: {
    meta: `/${version}/hotels/meta/get`,
    search: `/${version}/hotels/search`,
    get: `/${version}/hotels/get`,
    quote: `/${version}/hotels/quote`,
    book: `/${version}/hotels/bookings`,
    verify: (key) => `/${version}/hotels/bookings/${key}/razorpay/verify`,
  },
  referrals: {
    validate: `/${version}/referrals/validate`,
  },
  packages: {
    list: `/${version}/group-packages/list`,
    details: (slug) => `/${version}/group-packages/${slug}`,
  },
  bookings: {
    create: `/${version}/bookings`,
    list: `/${version}/bookings`,
    details: (id) => `/${version}/bookings/${id}`,
  },
};
