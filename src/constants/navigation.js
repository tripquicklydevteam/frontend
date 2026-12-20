import { ROUTES } from './routes';

// Main menu. Home pages use the coloured icons, inner pages the blue ones.
export const MAIN_NAV = [
  {
    to: ROUTES.home,
    activeFor: ['/packages'],
    label: 'Holiday Package',
    lines: ['Holiday', 'Package'],
    icon: '/images/icon-holiday.png',
    innerIcon: '/images/icon-holiday-bw.png',
  },
  {
    to: ROUTES.homestays,
    activeFor: ['/homestays'],
    label: 'Homestays & Villas',
    lines: ['Homestays &', 'Villas'],
    icon: '/images/icon-homestay.png',
    innerIcon: '/images/icon-homestay-bw.png',
  },
  {
    to: ROUTES.hotels,
    activeFor: ['/hotels'],
    label: 'Hotels',
    lines: ['Hotels'],
    icon: '/images/icon-hotel.png',
    innerIcon: '/images/icon-hotel-bw.png',
  },
  {
    to: ROUTES.enquiry,
    activeFor: ['/enquiry'],
    label: 'Enquiry',
    lines: ['Enquiry'],
    icon: '/images/icon-enquiry.png',
    innerIcon: '/images/icon-enquiry-bw.png',
  },
];

export const FOOTER_LINKS = [
  { to: ROUTES.home, label: 'Holiday Package' },
  { to: ROUTES.homestays, label: 'Homestays & Villas' },
  { to: ROUTES.hotels, label: 'Hotels' },
  { to: ROUTES.enquiry, label: 'Enquiry' },
  { to: ROUTES.about, label: 'About Us' },
  { to: ROUTES.gallery, label: 'Gallery' },
  { to: ROUTES.contact, label: 'Contact Us' },
];

export const POLICY_LINKS = [
  { to: ROUTES.paymentSecurity, label: 'Payment Security' },
  { to: ROUTES.privacyPolicy, label: 'Privacy Policy' },
];

export const ACCOUNT_NAV = [
  { to: ROUTES.profile, label: 'My Profile', icon: '/images/profile.png' },
  { to: ROUTES.trips, label: 'My Trips', icon: '/images/my-tour.png' },
  { to: ROUTES.coins, label: 'My TQ Coin', icon: '/images/coin.png', showCoins: true },
  { to: ROUTES.refer, label: 'Refer a Friend', icon: '/images/refer-icon.png' },
];
