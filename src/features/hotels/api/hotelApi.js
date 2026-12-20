import { delay } from '@/utils/delay';
import { HOTEL_RESULTS } from '../data/hotelResults';
import { KASHMIR_HOTELS } from '../data/kashmirHotels';
import { getSampleHotel } from '../data/sampleHotel';

/* DEMO: there is no hotels API yet, so these return the sample data of the HTML pages.
   TODO (API): replace the bodies with apiClient calls and keep the returned shapes. */
export const hotelApi = {
  // Cards on the Hotels and Homestays pages. kind: 'hotel' | 'homestay'
  async getHandpicked() {
    return delay(0, KASHMIR_HOTELS);
  },

  // { city, checkin, checkout, rooms, guests } - the sample shows the same hotels for every city
  async search() {
    return delay(300, HOTEL_RESULTS);
  },

  // null = hotel not found
  async getBySlug(slug) {
    return delay(200, getSampleHotel(slug));
  },
};
