export const ROUTES = {
  home: '/',
  packages: '/packages',
  package: (slug) => `/packages/${slug}`,
  book: (slug) => `/packages/${slug}/book`,
  booked: '/booking-received',
  hotels: '/hotels',
  hotelSearch: '/hotels/search',
  hotel: (slug) => `/hotels/${slug}`,
  hotelBook: (slug) => `/hotels/${slug}/book`,
  homestays: '/homestays',
  enquiry: '/enquiry',
  enquiryFor: (tour) => `/enquiry?type=tour&place=${encodeURIComponent(tour.trim())}`,
  about: '/about-us',
  gallery: '/gallery',
  contact: '/contact',
  profile: '/my-account/profile',
  trips: '/my-account/trips',
  coins: '/my-account/tq-coin',
  refer: '/my-account/refer-a-friend',
  // TODO: these pages are not created yet (they open the "page not found" page)
  paymentSecurity: '/payment-security',
  privacyPolicy: '/privacy-policy',
  terms: '/terms-and-conditions',
};

// Link to the package list for one place, e.g. /packages?to=Goa
export const packagesTo = (place) => `${ROUTES.packages}?to=${encodeURIComponent(place)}`;
export const packagesIn = (category) => `${ROUTES.packages}?category=${category}`;
