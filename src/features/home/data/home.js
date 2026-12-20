import { packagesTo } from '@/constants/routes';

const tile = (name, image) => ({
  name,
  image: `/images/home-gt-${image}.jpg`,
  to: packagesTo(name),
});
const GOA = tile('Goa', 'goa');
const MIRIK = tile('Mirik', 'mirik');
const ANDAMAN = tile('Andaman', 'andaman');
const KASHMIR = tile('Kashmir', 'kasmir');

export const FAMILY_TOURS = [GOA, MIRIK, ANDAMAN, KASHMIR];
export const EDUCATION_TOURS = [ANDAMAN, KASHMIR, MIRIK, GOA];
export const HONEYMOON_TOURS = [KASHMIR, ANDAMAN, GOA, MIRIK];
export const HONEYMOON_PLACES = ['Malaysia', 'Bali', 'Vietnam', 'Thailand', 'Maldives'];
export const NORTH_EAST_TOURS = [
  ANDAMAN,
  KASHMIR,
  MIRIK,
  GOA,
  ANDAMAN,
  MIRIK,
  KASHMIR,
  GOA,
];

export const TOUR_CATEGORIES = [
  { key: 'budget', label: 'Budget Weekend Tour', icon: '/images/icon-budget-tour.png' },
  {
    key: 'international',
    label: 'International Tour',
    icon: '/images/icon-int-tour.png',
  },
  { key: 'offbeat', label: 'Offbeat Destination', icon: '/images/icon-offbeat.png' },
  { key: 'ladies', label: 'Ladies Special', icon: '/images/icon-ladies-special.png' },
  { key: 'spiritual', label: 'Spiritual Tour', icon: '/images/icon-spiritual-tour.png' },
];

export const EXPLORE_GROUPS = [
  {
    name: 'Hill',
    image: '/images/explore-hill.jpg',
    places: ['Darjeeling', 'Gangtok', 'Mirik', 'Tinchuley'],
  },
  {
    name: 'Beach',
    image: '/images/explore-beach.jpg',
    places: ['Goa', 'Andaman', 'Maldives', 'Puri'],
  },
  {
    name: 'Desert',
    image: '/images/explore-desert.jpg',
    places: ['Rajasthan', 'Rann of Kutch', 'Dubai', 'Bikaner'],
  },
  {
    name: 'Forest',
    image: '/images/explore-forest.jpg',
    places: ['Jim Corbett', 'Molai Forest', 'Sundarbans', 'Valmiki National Park'],
  },
];

const plane = (name, number) => ({ name, image: `/images/flight-window-0${number}.png` });
export const INTERNATIONAL_TOURS = [
  plane('Malaysia', 1),
  plane('Bali', 2),
  plane('Dubai', 3),
  plane('Singapore', 4),
  plane('Malaysia', 1),
  plane('Bali', 2),
  plane('Dubai', 3),
];

// TODO (API): real "starting at" prices
export const TOP_10 = [
  ANDAMAN,
  KASHMIR,
  MIRIK,
  GOA,
  ANDAMAN,
  MIRIK,
  KASHMIR,
  GOA,
  ANDAMAN,
  KASHMIR,
].map((place) => ({ ...place, price: 13700 }));

const DUBAI = {
  name: 'Dubai',
  image: '/images/pd-1.jpg',
  text: 'Desert safaris, skyline views and world-class shopping.',
};
const SINGAPORE = {
  name: 'Singapore',
  image: '/images/pd-2.jpg',
  text: 'Gardens by the Bay, Sentosa Island and street-food trails.',
};
export const POPULAR = [
  DUBAI,
  SINGAPORE,
  DUBAI,
  SINGAPORE,
  DUBAI,
  SINGAPORE,
  DUBAI,
  SINGAPORE,
  DUBAI,
];
