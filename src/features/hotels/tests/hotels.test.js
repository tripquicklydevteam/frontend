import { describe, expect, it } from 'vitest';
import { addDaysISO, daysFromToday } from '@/utils/date';
import { HOTEL_RESULTS } from '../data/hotelResults';
import { EMPTY_FILTERS, filterHotels, SORTS } from '../utils/hotelFilters';
import { readHotelSearch } from '../utils/hotelSearch';

const filter = (changes) => filterHotels(HOTEL_RESULTS, { ...EMPTY_FILTERS, ...changes });

describe('hotel filters', () => {
  it('shows every hotel at first', () => {
    expect(filter({})).toHaveLength(HOTEL_RESULTS.length);
  });

  it('needs all ticked amenities and the minimum rating', () => {
    const found = filter({ amenities: ['pool', 'parking'], rating: '4' });
    expect(found.length).toBeGreaterThan(0);
    found.forEach((hotel) => {
      expect(hotel.amenities).toEqual(expect.arrayContaining(['pool', 'parking']));
      expect(hotel.rating).toBeGreaterThanOrEqual(4);
    });
  });

  it('sorts by price', () => {
    const prices = HOTEL_RESULTS.toSorted(SORTS['price-asc'][1]).map(
      ({ price }) => price,
    );
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});

describe('readHotelSearch', () => {
  it('uses the values of the link', () => {
    const checkin = daysFromToday(3);
    const checkout = daysFromToday(5);
    const params = new URLSearchParams({
      city: 'Puri',
      checkin,
      checkout,
      adults: 3,
      children: 1,
    });
    expect(readHotelSearch(params)).toEqual({
      city: 'Puri',
      checkin,
      checkout,
      rooms: 1,
      guests: 4,
    });
  });

  it('repairs missing, past and reversed dates', () => {
    const checkin = daysFromToday(7);
    const params = new URLSearchParams({
      checkin: '2020-01-01',
      checkout: 'abc',
      rooms: 99,
    });
    expect(readHotelSearch(params)).toEqual({
      city: 'Goa',
      checkin,
      checkout: addDaysISO(checkin, 2),
      rooms: 8,
      guests: 2,
    });
  });
});
