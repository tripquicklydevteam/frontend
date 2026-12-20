const version = import.meta.env.VITE_API_VERSION || 'v1';

export const API_ENDPOINTS = {
  auth: {
    login: `/${version}/auth/login`,
    logout: `/${version}/auth/logout`,
    refresh: `/${version}/auth/refresh`,
    me: `/${version}/auth/me`,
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
