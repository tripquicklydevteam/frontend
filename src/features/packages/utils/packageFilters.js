import { matchesStars } from '@/components/filters';
import { getPrice, getStars } from './packageInfo';

export const NIGHTS = { min: 1, max: 15 };

export const EMPTY_FILTERS = {
  budget: [],
  nights: [NIGHTS.min, NIGHTS.max],
  stars: [],
  types: [],
  transport: [],
};

export const BUDGETS = [
  ['below-10000', 'Below ₹10,000', (price) => price < 10000],
  ['10000-15000', '₹10,000 to ₹15,000', (price) => price >= 10000 && price <= 15000],
  ['above-15000', 'Above ₹15,000', (price) => price > 15000],
];

export const TYPES = [
  [
    'premium',
    'Premium package',
    ({ pricing }) =>
      /premium/i.test(pricing?.packageType) ||
      Boolean(pricing?.variants?.some(({ name }) => /premium/i.test(name))),
  ],
  ['group', 'Group Package', ({ pricing }) => /group/i.test(pricing?.packageType)],
];

const searchText = (item) =>
  [
    item.title,
    item.excerpt,
    ...(item.itinerary ?? []).flatMap(({ title, description }) => [title, description]),
  ].join(' ');

export function matchesPlace(item, place) {
  const word = place.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b${word}\\b`, 'i').test(searchText(item));
}

/* Tour categories (/packages?category=...).
   TODO (API): the packages have no category field yet, so these are guessed from the text. */
export const CATEGORIES = {
  budget: {
    title: 'Budget Weekend Tours',
    match: ({ duration_nights: nights }) => nights <= 4,
  },
  honeymoon: {
    title: 'Honeymoon Tours',
    match: (item) => /honeymoon|couple/i.test(searchText(item)),
  },
  group: {
    title: 'Group Tours',
    match: ({ pricing }) => /group/i.test(pricing?.packageType),
  },
  international: {
    title: 'International Tours',
    match: (item) => item.package_data?.trip_scope === 'International',
  },
  offbeat: {
    title: 'Offbeat Destinations',
    match: (item) => /offbeat|trek/i.test(searchText(item)),
  },
  ladies: {
    title: 'Ladies Special Tours',
    match: (item) => /ladies|women/i.test(searchText(item)),
  },
  spiritual: {
    title: 'Spiritual Tours',
    match: (item) => /spiritual|pilgrim|yatra|dham/i.test(searchText(item)),
  },
};

export function filterPackages(packages, { budget, nights, stars, types, transport }) {
  const [low, high] = nights;
  return packages.filter((item) => {
    const { price } = getPrice(item.pricing);
    const duration = item.duration_nights ?? 0;
    return (
      (!budget.length ||
        BUDGETS.some(([key, , ok]) => budget.includes(key) && ok(price))) &&
      // the ends of the slider mean "no limit"
      (low === NIGHTS.min || duration >= low) &&
      (high === NIGHTS.max || duration <= high) &&
      matchesStars(stars, getStars(item)) &&
      (!types.length || TYPES.some(([key, , ok]) => types.includes(key) && ok(item))) &&
      (!transport.includes('train') || item.train_ticket_included) &&
      (!transport.includes('flight') || item.flight_ticket_included)
    );
  });
}
