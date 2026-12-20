// Our own property. TODO: confirm the star category, Google rating and Google Maps link.
const photo = (number) => ({
  big: `/images/hotels/habak-resort-big-0${number}.jpg`,
  thumb: `/images/hotels/habak-resort-thumb-0${number}.jpg`,
});

export const FEATURED_HOTEL = {
  id: 'trip-quickly-habak-resort',
  name: 'Trip Quickly Habak Resort',
  stars: 3,
  location: 'Hazratbal Road, Srinagar, Jammu & Kashmir',
  photos: [photo(4), photo(1), photo(2), photo(3)],
  rating: 4.5,
  reviewUrl:
    'https://www.google.com/maps/search/?api=1&query=Trip+Quickly+Habak+Resort+Srinagar',
  nearby: ['Hazratbal Shrine', 'Dal Lake', 'Nigeen Lake', 'University of Kashmir'],
  amenities: [
    ['ac', 'AC Deluxe Rooms'],
    ['wifi', 'Free Wi-Fi'],
    ['food', 'Restaurant'],
    ['parking', 'Car Parking'],
    ['users', 'For 2 Adults'],
  ],
  regularPrice: 3200,
  price: 1800,
  discount: 44,
  taxes: 216,
};
