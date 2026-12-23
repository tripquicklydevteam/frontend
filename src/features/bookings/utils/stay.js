// Booking of a hotel, homestay or villa

export const newRoom = (adults = 2, children = 0) => ({
  adults,
  childAges: Array(children).fill(''), // '' = not chosen yet
});

export const hasAllAges = (rooms) =>
  rooms.every(({ childAges }) => childAges.every((age) => age !== ''));

// The choices on the page -> body of the "quote" call
export function toQuote({
  hotelId,
  checkin,
  checkout,
  offer,
  rooms,
  extras,
  coupon,
  payMode,
}) {
  return {
    hotelId,
    checkIn: checkin,
    checkOut: checkout,
    rooms: rooms.map(({ adults, childAges }) => ({
      roomTypeId: offer.roomTypeId,
      ratePlanId: offer.ratePlanId,
      adults,
      children: childAges.length,
      // small children stay free, so the server needs the ages for the right price
      childAges: hasAllAges(rooms) ? childAges.map(Number) : [],
    })),
    extras: Object.entries(extras)
      .filter(([, qty]) => qty > 0)
      .map(([key, qty]) => ({ key, qty })),
    ...(coupon && { coupon }),
    ...(payMode && { payMode }),
  };
}

// The same + the customer -> body of the booking call
export function toStayBooking({ quote, payMode, method, form, phone, coins }) {
  const name = `${form.firstName} ${form.lastName ?? ''}`.trim();
  return {
    ...quote,
    payMode,
    paymentMethod: method,
    customer: { name, phone: `+91${phone}`, ...(form.email && { email: form.email }) },
    ...(form.note && { specialRequests: form.note }),
    ...(coins > 0 && { wallet: { amount: coins } }),
    source: 'website',
  };
}
