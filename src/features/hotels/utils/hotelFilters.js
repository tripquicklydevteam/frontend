import { matchesStars } from '@/components/filters';

export const PRICE = { min: 1500, max: 10000, step: 500 };

export const EMPTY_FILTERS = {
  price: [PRICE.min, PRICE.max],
  stars: [],
  rating: '0',
  amenities: [],
};

export const RATINGS = [
  ['0', 'Any rating'],
  ['4.5', '4.5 & above (Excellent)'],
  ['4', '4.0 & above (Very Good)'],
  ['3.5', '3.5 & above (Good)'],
];

const MAX_AMENITIES = 8;

// The amenities that most of these hotels have: [key, label]
export function getAmenityOptions(hotels) {
  const found = new Map();
  hotels.forEach(({ amenities }) =>
    amenities.forEach(({ key, label }) => {
      found.set(key, { label, count: (found.get(key)?.count ?? 0) + 1 });
    }),
  );
  return [...found]
    .sort(([, a], [, b]) => b.count - a.count)
    .slice(0, MAX_AMENITIES)
    .map(([key, { label }]) => [key, label]);
}

export const SORTS = {
  popular: ['Popularity', () => 0],
  'price-asc': ['Price: Low to High', (a, b) => a.price - b.price],
  'price-desc': ['Price: High to Low', (a, b) => b.price - a.price],
  rating: ['Guest Rating', (a, b) => (b.rating ?? 0) - (a.rating ?? 0)],
};

export function filterHotels(hotels, { price: [low, high], stars, rating, amenities }) {
  return hotels.filter(
    (hotel) =>
      // the ends of the slider mean "no limit"
      (low === PRICE.min || hotel.price >= low) &&
      (high === PRICE.max || hotel.price <= high) &&
      (hotel.rating ?? 0) >= Number(rating) &&
      matchesStars(stars, hotel.stars) &&
      amenities.every((key) => hotel.amenities.some((amenity) => amenity.key === key)),
  );
}
