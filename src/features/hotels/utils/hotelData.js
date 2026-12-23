import { mediaUrl } from '@/utils/mediaUrl';
import { formatDate } from '@/utils/date';
import { plural } from '@/utils/number';
import { kindOf } from './hotelKinds';

/* Turns the answers of the hotels API into what the pages need. Prices are for one night in
   one room, without GST. GST is in `taxes`. */

const ICONS = {
  wifi: 'wifi',
  parking: 'parking',
  pool: 'pool',
  restaurant: 'food',
  breakfast: 'food',
  bar: 'food',
  veg_only: 'food',
  room_service: 'bell',
  front_desk_24h: 'clock',
  ac: 'ac',
  lift: 'lift',
  laundry: 'laundry',
  cctv: 'shield',
};
export const amenityIcon = (key) => ICONS[key] ?? 'check';

const RATING_WORDS = [
  [4.5, 'Excellent'],
  [4, 'Very Good'],
  [3.5, 'Good'],
  [0, 'Average'],
];

const toRating = (rating) =>
  rating?.count > 0
    ? {
        rating: rating.average,
        ratingWord: RATING_WORDS.find(([from]) => rating.average >= from)[1],
        reviews: rating.count,
      }
    : { rating: null, ratingWord: '', reviews: 0 };

const toPhoto = (image, name, size) => ({
  src: mediaUrl(image.formats?.[size]?.url ?? image.url),
  alt: image.alt || name,
});

const toAddress = ({ line, city, state } = {}) =>
  [line, city, state]
    .filter((part, i, parts) => part && !parts[i - 1]?.includes(part))
    .join(', ');

function toBase(data) {
  return {
    id: data.slug,
    kind: kindOf(data.propertyType),
    name: data.name,
    stars: data.starRating ?? 0,
    city: data.address?.city ?? data.location?.name ?? '',
    address: toAddress(data.address) || (data.location?.path ?? ''),
    highlights: data.highlights ?? [],
    amenities: data.amenities ?? [],
    discount: data.onSale ? Math.round(data.percentageOfSales ?? 0) : 0,
    ...toRating(data.rating),
  };
}

// One hotel of a list
export function toHotelCard(data) {
  const price = data.fromPrice?.perNightSplit;
  return {
    ...toBase(data),
    photos: data.coverImage ? [toPhoto(data.coverImage, data.name, 'medium')] : [],
    room: [data.fromPrice?.roomType, data.fromPrice?.ratePlan]
      .filter(Boolean)
      .join(' · '),
    price: price?.price ?? data.fromPrice?.perNight ?? null,
    taxes: price?.tax ?? 0,
  };
}

// "2 adults" fit in a room when all three limits of the room allow it
export const fitsRoom = ({ maxAdults, maxChildren, max }, adults, children) =>
  adults <= maxAdults && children <= maxChildren && adults + children <= max;

function toOffer(room, offer, party) {
  const { occupancy } = room;
  const price = offer.perNightSplit;
  let problem = '';
  if (!fitsRoom(occupancy, party.adults, party.children)) {
    problem = `This room is for up to ${plural(occupancy.max, 'guest')} (${plural(occupancy.maxAdults, 'adult')}). Please add a room.`;
  } else if (!offer.available) {
    problem = offer.reasons?.join(' ') || 'Sold out for these dates.';
  } else if (room.roomsLeft !== null && room.roomsLeft < party.rooms) {
    problem = `Only ${plural(room.roomsLeft, 'room')} left for these dates.`;
  }
  return {
    id: `room-${room.id}-${offer.ratePlanId}`,
    roomTypeId: room.id,
    ratePlanId: offer.ratePlanId,
    name: room.name,
    rateName: offer.name,
    occupancy,
    roomsLeft: room.roomsLeft,
    tags: [
      offer.acTypeLabel && {
        label: offer.acTypeLabel,
        className: offer.acType === 'ac' ? 'tag-ac' : 'tag-nonac',
      },
      { label: offer.name, className: 'tag-food' },
    ].filter(Boolean),
    facilities: [
      [room.bed?.count > 1 && room.bed.count, room.bed?.label]
        .filter(Boolean)
        .join(' × '),
      room.viewLabel,
      `Up to ${plural(occupancy.max, 'guest')}`,
      ...(room.amenities ?? []).map(({ label }) => label),
      offer.freeCancellationUntil &&
        `Free cancellation until ${formatDate(offer.freeCancellationUntil)}`,
      offer.paymentLabel,
    ].filter(Boolean),
    price: price?.price ?? offer.perNight ?? offer.fromPerNight,
    taxes: price?.tax ?? 0,
    savings: offer.savings ?? 0,
    problem,
  };
}

function toRules(data) {
  const rules = data.policies ?? {};
  const yesNo = (value, yes, no) => (value === true ? yes : value === false && no);
  return [
    ['Check-in', data.checkInTime && `from ${data.checkInTime}`],
    ['Check-out', data.checkOutTime && `until ${data.checkOutTime}`],
    ['Cancellation', rules.cancellation],
    ['Children', rules.children],
    ['Pets', rules.pets],
    ['ID proof', rules.idProof],
    ['Couples', yesNo(rules.coupleFriendly, 'Unmarried couples are welcome.')],
    ['Local ID', yesNo(rules.localIdAllowed, 'Accepted.', 'Not accepted.')],
    ['Smoking', yesNo(rules.smokingAllowed, 'Allowed.', 'Not allowed.')],
    ['Other', rules.other],
  ].filter(([, text]) => text);
}

// The hotel page. party: { rooms, adults, children } with the guests of ONE room
export function toHotelDetails(data, party) {
  const photos = data.gallery?.length ? data.gallery : [data.coverImage].filter(Boolean);
  const { lat, lng } = data.geo ?? {};
  const base = toBase(data);
  const place = lat && lng ? `${lat},${lng}` : `${data.name}, ${base.address}`;
  return {
    ...base,
    apiId: data.id,
    about: data.shortDescription ?? '',
    photos: photos.map((image) => toPhoto(image, data.name, 'large')),
    mapUrl: `https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`,
    childMaxAge: data.policies?.childMaxAge ?? 12,
    rules: toRules(data),
    offers: (data.rooms ?? []).flatMap((room) =>
      room.offers.map((offer) => toOffer(room, offer, party)),
    ),
  };
}

// Places of the search box: cities first
const PLACE_KINDS = ['city', 'area', 'state'];
export const toPlaces = (locations = []) =>
  PLACE_KINDS.flatMap((kind) => locations.filter((place) => place.kind === kind)).map(
    ({ id, name, path }) => ({
      id,
      name,
      sub: path.split(' › ').slice(0, -1).reverse().join(', '),
    }),
  );
