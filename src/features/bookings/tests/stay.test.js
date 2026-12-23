import { describe, expect, it } from 'vitest';
import { newRoom, toQuote, toStayBooking } from '../utils/stay';

const offer = { roomTypeId: 1, ratePlanId: 2 };
const base = {
  hotelId: 5,
  checkin: '2027-02-10',
  checkout: '2027-02-12',
  offer,
  rooms: [newRoom(), { adults: 1, childAges: ['0', '7'] }],
  extras: { breakfast: 1, pickup: 0 },
  coupon: '',
  payMode: null,
};

describe('stay booking', () => {
  it('sends every room with its guests, and only the chosen extras', () => {
    expect(toQuote(base)).toEqual({
      hotelId: 5,
      checkIn: '2027-02-10',
      checkOut: '2027-02-12',
      rooms: [
        { ...offer, adults: 2, children: 0, childAges: [] },
        { ...offer, adults: 1, children: 2, childAges: [0, 7] },
      ],
      extras: [{ key: 'breakfast', qty: 1 }],
    });
  });

  it('does not send ages that are not chosen yet', () => {
    const quote = toQuote({ ...base, rooms: [newRoom(2, 1)] });
    expect(quote.rooms[0]).toMatchObject({ children: 1, childAges: [] });
  });

  it('adds the customer, and coins only when they are used', () => {
    const form = { firstName: 'Ravi', lastName: '', email: '', note: 'High floor' };
    const booking = { quote: {}, payMode: 'hotel', method: 'pay_at_hotel', form };
    expect(toStayBooking({ ...booking, phone: '9876543210', coins: 0 })).toEqual({
      payMode: 'hotel',
      paymentMethod: 'pay_at_hotel',
      customer: { name: 'Ravi', phone: '+919876543210' },
      specialRequests: 'High floor',
      source: 'website',
    });
    expect(toStayBooking({ ...booking, phone: '1', coins: 50 }).wallet).toEqual({
      amount: 50,
    });
  });
});
