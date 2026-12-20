import { HOTEL_DETAIL } from './hotelDetail';
import { HOTEL_RESULTS } from './hotelResults';
import { KASHMIR_HOTELS } from './kashmirHotels';

const CARDS = [...HOTEL_RESULTS, ...KASHMIR_HOTELS];

// DEMO ONLY - delete this file when the hotels API is ready.
// Builds a full hotel page for every hotel card from one sample hotel.
export function getSampleHotel(slug) {
  const card = CARDS.find(({ id }) => id === slug);
  if (!card || slug === HOTEL_DETAIL.id)
    return slug === HOTEL_DETAIL.id ? HOTEL_DETAIL : null;

  const base = HOTEL_DETAIL.rooms[0].price;
  const scale = (value) => Math.round((value * card.price) / base / 50) * 50;
  const address = card.address ?? card.location;

  return {
    ...HOTEL_DETAIL,
    id: card.id,
    name: card.name,
    city: card.city ?? 'Goa',
    stars: card.stars ?? HOTEL_DETAIL.stars,
    address,
    nearby: (card.nearby ?? []).map((name) => ({ name })),
    photos: card.photos ?? [
      { src: card.image, alt: card.name },
      ...HOTEL_DETAIL.photos.slice(1),
    ],
    rating: card.rating ?? HOTEL_DETAIL.rating,
    ratingWord: card.ratingWord ?? HOTEL_DETAIL.ratingWord,
    mapUrl: `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`,
    rooms: HOTEL_DETAIL.rooms.map((room, i) => {
      if (i === 0) {
        const { price, regularPrice, discount, taxes } = card;
        return { ...room, price, regularPrice, discount, taxes };
      }
      const price = scale(room.price);
      return {
        ...room,
        price,
        regularPrice: scale(room.regularPrice),
        taxes: Math.round(price * 0.12),
      };
    }),
  };
}
