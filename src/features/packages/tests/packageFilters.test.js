import { describe, expect, it } from 'vitest';
import {
  CATEGORIES,
  EMPTY_FILTERS,
  filterPackages,
  matchesPlace,
} from '../utils/packageFilters';
import { getIncludes, getPrice, getSaleNote } from '../utils/packageInfo';

const kerala = {
  title: 'Kerala Backwaters',
  excerpt: 'Tea gardens of Munnar',
  duration_nights: 5,
  hotel_category_rating: '4 Star',
  itinerary: [{ title: 'Kochi', meals: 'Breakfast', description: '<p>Waterfalls</p>' }],
  package_data: { trip_scope: 'National' },
  pricing: { price: 12000, regularPrice: 15000, packageType: 'Group Package' },
};
const thailand = {
  title: 'Thailand Beach Escape',
  duration_nights: 9,
  hotel_category_rating: null,
  package_data: { trip_scope: 'International' },
  pricing: { price: 45000, regularPrice: 45000, packageType: 'Group Package' },
};
const all = [kerala, thailand];
const filter = (changes) => filterPackages(all, { ...EMPTY_FILTERS, ...changes });

describe('package filters', () => {
  it('shows everything when no filter is set', () => {
    expect(filter({})).toEqual(all);
  });

  it('filters by budget, nights and hotel stars', () => {
    expect(filter({ budget: ['10000-15000'] })).toEqual([kerala]);
    expect(filter({ budget: ['10000-15000', 'above-15000'] })).toEqual(all);
    expect(filter({ nights: [6, 15] })).toEqual([thailand]);
    expect(filter({ stars: ['4'] })).toEqual([kerala]);
    // a package without a star rating is not "below 3 star"
    expect(filter({ stars: ['below3'] })).toEqual([]);
  });

  it('finds a place in the title or text, as a whole word', () => {
    expect(matchesPlace(kerala, 'munnar')).toBe(true);
    expect(matchesPlace(kerala, 'Mun')).toBe(false);
    expect(matchesPlace(kerala, 'Goa (North')).toBe(false);
  });

  it('knows the international tours', () => {
    expect(all.filter(CATEGORIES.international.match)).toEqual([thailand]);
  });
});

describe('package info', () => {
  it('works out the discount and what is included', () => {
    expect(getPrice(kerala.pricing).discount).toBe(20);
    expect(getPrice(thailand.pricing).discount).toBe(0);
    const sale = { ...thailand.pricing, salePrice: 42500, onSale: true };
    expect(getPrice(sale)).toMatchObject({
      price: 42500,
      regularPrice: 45000,
      discount: 6,
    });
    expect(getPrice({ ...sale, onSale: false }).price).toBe(45000);

    const activeSale = { travelDate: '2027-01-14', endDate: '2026-12-27' };
    expect(getSaleNote({ ...sale, activeSale })).toBe(
      'Sale price for 14 Jan 2027 trip, offer ends 27 Dec 2026',
    );
    expect(getSaleNote({ ...sale, activeSale, onSale: false })).toBe('');
    expect(getSaleNote(thailand.pricing)).toBe('');
    expect(getIncludes(kerala)).toEqual(['4 Star Hotel', 'Food']);
  });
});
