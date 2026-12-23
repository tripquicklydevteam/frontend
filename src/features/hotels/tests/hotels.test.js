import { describe, expect, it } from 'vitest';
import { addDaysISO, daysFromToday } from '@/utils/date';
import { toHotelCard, toHotelDetails, toPlaces } from '../utils/hotelData';
import {
  EMPTY_FILTERS,
  filterHotels,
  getAmenityOptions,
  SORTS,
} from '../utils/hotelFilters';
import { readHotelSearch, splitGuests } from '../utils/hotelSearch';

const wifi = { key: 'wifi', label: 'Free Wi-Fi' };
const pool = { key: 'pool', label: 'Swimming pool' };
const HOTELS = [
  { id: 'a', price: 4200, stars: 4, rating: null, amenities: [wifi] },
  { id: 'b', price: 9500, stars: 5, rating: 4.5, amenities: [wifi, pool] },
  { id: 'c', price: 2200, stars: 3, rating: 4, amenities: [wifi] },
];
const filter = (changes) =>
  filterHotels(HOTELS, { ...EMPTY_FILTERS, ...changes }).map(({ id }) => id);

const room = {
  id: 1,
  name: 'Deluxe Room',
  bed: { label: 'Double bed', count: 1 },
  occupancy: { base: 2, maxAdults: 3, maxChildren: 2, max: 4 },
  amenities: [],
  roomsLeft: 2,
  offers: [
    {
      ratePlanId: 7,
      name: 'Room only',
      acType: 'ac',
      acTypeLabel: 'AC',
      available: true,
      reasons: [],
      perNightSplit: { price: 4200, tax: 210, total: 4410 },
    },
  ],
};
const data = {
  id: 1,
  slug: 'pine',
  name: 'Pine View',
  propertyType: 'hotel',
  starRating: 4,
  address: { line: 'Mall Road, Manali', city: 'Manali', state: 'Himachal Pradesh' },
  rating: null,
  coverImage: { url: '/uploads/a.jpg', alt: '' },
  fromPrice: { perNight: 4410, perNightSplit: { price: 4200, tax: 210 } },
  rooms: [room],
};
const problem = (party, changes) =>
  toHotelDetails({ ...data, rooms: [{ ...room, ...changes }] }, party).offers[0].problem;

describe('hotel data', () => {
  it('shows the price without GST, and hotels without reviews', () => {
    expect(toHotelCard(data)).toMatchObject({
      id: 'pine',
      price: 4200,
      taxes: 210,
      rating: null,
      reviews: 0,
      address: 'Mall Road, Manali, Himachal Pradesh',
    });
  });

  it('says why a room cannot be booked', () => {
    const two = { rooms: 1, adults: 2, children: 0 };
    expect(problem(two)).toBe('');
    expect(problem({ ...two, adults: 4 })).toMatch('up to 4 guests (3 adults)');
    expect(problem({ ...two, rooms: 3 })).toBe('Only 2 rooms left for these dates.');
    const sold = [{ ...room.offers[0], available: false, reasons: ['Sold out.'] }];
    expect(problem(two, { offers: sold })).toBe('Sold out.');
  });

  it('lists cities before areas and states, without countries', () => {
    const place = (id, name, kind, path) => ({ id, name, kind, path });
    expect(
      toPlaces([
        place(1, 'India', 'country', 'India'),
        place(2, 'Goa', 'state', 'India › Goa'),
        place(3, 'Baga', 'area', 'India › Goa › Calangute › Baga'),
        place(4, 'Calangute', 'city', 'India › Goa › Calangute'),
      ]),
    ).toEqual([
      { id: 4, name: 'Calangute', sub: 'Goa, India' },
      { id: 3, name: 'Baga', sub: 'Calangute, Goa, India' },
      { id: 2, name: 'Goa', sub: 'India' },
    ]);
  });
});

describe('hotel filters', () => {
  it('shows every hotel at first, also without reviews', () => {
    expect(filter({})).toEqual(['a', 'b', 'c']);
  });

  it('needs all ticked amenities, the rating and the price', () => {
    expect(filter({ amenities: ['wifi', 'pool'] })).toEqual(['b']);
    expect(filter({ rating: '4' })).toEqual(['b', 'c']);
    expect(filter({ price: [1500, 4500] })).toEqual(['a', 'c']);
    expect(filter({ stars: ['3', '5'] })).toEqual(['b', 'c']);
  });

  it('offers the most common amenities first', () => {
    expect(getAmenityOptions(HOTELS)).toEqual([
      ['wifi', 'Free Wi-Fi'],
      ['pool', 'Swimming pool'],
    ]);
  });

  it('sorts by price', () => {
    expect(HOTELS.toSorted(SORTS['price-asc'][1]).map(({ id }) => id)).toEqual([
      'c',
      'a',
      'b',
    ]);
  });
});

describe('hotel search', () => {
  it('uses the values of the link', () => {
    const checkin = daysFromToday(3);
    const checkout = daysFromToday(5);
    const params = new URLSearchParams({
      type: 'homestay',
      city: 'Puri',
      checkin,
      checkout,
      adults: 3,
      children: 1,
    });
    expect(readHotelSearch(params)).toEqual({
      kind: 'homestay',
      city: 'Puri',
      checkin,
      checkout,
      rooms: 1,
      adults: 3,
      children: 1,
    });
  });

  it('repairs missing, past and too long dates, and rooms without an adult', () => {
    const checkin = daysFromToday(7);
    expect(
      readHotelSearch(new URLSearchParams({ checkin: '2020-01-01', rooms: 99 })),
    ).toEqual({
      kind: 'hotel',
      city: '',
      checkin,
      checkout: addDaysISO(checkin, 2),
      rooms: 2,
      adults: 2,
      children: 0,
    });
    const long = { checkin, checkout: addDaysISO(checkin, 90) };
    expect(readHotelSearch(new URLSearchParams(long)).checkout).toBe(
      addDaysISO(checkin, 30),
    );
  });

  it('shares the guests over the rooms', () => {
    expect(splitGuests({ rooms: 2, adults: 5, children: 1 })).toEqual([
      { adults: 3, children: 0 },
      { adults: 2, children: 1 },
    ]);
  });
});
