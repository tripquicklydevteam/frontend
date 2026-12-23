import apiClient from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/apiEndpoints';
import { toHotelCard, toHotelDetails, toPlaces } from '../utils/hotelData';
import { KINDS } from '../utils/hotelKinds';
import { splitGuests } from '../utils/hotelSearch';

const { hotels } = API_ENDPOINTS;
const PAGE_SIZE = 50; // the most the API gives at once

async function searchAll(filters) {
  const getPage = async (page) =>
    (await apiClient.post(hotels.search, { ...filters, page, pageSize: PAGE_SIZE })).data;
  const first = await getPage(1);
  const pageCount = first.meta?.pagination?.pageCount ?? 1;
  const others = await Promise.all(
    Array.from({ length: pageCount - 1 }, (_, i) => getPage(i + 2)),
  );
  return [first, ...others].flatMap(({ data }) => data);
}

export const hotelApi = {
  // Cities and areas for the search box: [{ id, name, sub }]
  async getPlaces(kind) {
    const { data } = await apiClient.post(hotels.meta, {
      propertyType: KINDS[kind].type,
    });
    return toPlaces(data.data.locations);
  },

  // Cards on the Hotels and Homestays pages. The featured ones come first.
  async getHandpicked(kind) {
    const { data } = await apiClient.post(hotels.search, {
      propertyType: KINDS[kind].type,
      pageSize: 12,
    });
    return data.data
      .toSorted((a, b) => Number(b.featured) - Number(a.featured))
      .map(toHotelCard);
  },

  // Only hotels that have rooms for these dates. places: answer of getPlaces
  async search({ kind, city, checkin, checkout, rooms, adults, children }, places) {
    const place = places.find(({ name }) => name.toLowerCase() === city.toLowerCase());
    const found = await searchAll({
      propertyType: KINDS[kind].type,
      ...(place ? { location: String(place.id) } : city && { q: city }),
      checkIn: checkin,
      checkOut: checkout,
      rooms,
      adults,
      children,
    });
    return found.map(toHotelCard);
  },

  // null = hotel not found
  async getBySlug(slug, stay) {
    // The API prices one room here, so ask for the one with the most guests
    const party = splitGuests(stay).reduce((a, b) =>
      b.adults + b.children > a.adults + a.children ? b : a,
    );
    try {
      const { data } = await apiClient.post(hotels.get, {
        idOrSlug: slug,
        checkIn: stay.checkin,
        checkOut: stay.checkout,
        rooms: 1,
        ...party,
      });
      return toHotelDetails(data.data, { ...party, rooms: stay.rooms });
    } catch (error) {
      if (error.response?.status === 404) return null;
      throw error;
    }
  },
};
