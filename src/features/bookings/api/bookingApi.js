import { authApi } from '@/features/auth';
import apiClient from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/apiEndpoints';

const { store, hotels } = API_ENDPOINTS;

// Sends a booking of the signed-in customer
async function sendBooking(url, data, headers) {
  await authApi.me(); // renews an expired login, so the booking gets linked to the customer
  try {
    const answer = await apiClient.post(url, data, {
      withAuth: true,
      timeout: 60_000,
      headers,
    });
    return answer.data.data;
  } catch (error) {
    if (!error.response || error.response.status >= 500) {
      // it may have worked: don't let the customer book twice
      error.message =
        'We could not confirm your booking. Please check My Trips before you try again.';
    }
    throw error;
  }
}

export const bookingApi = {
  // { requireTravellerNames, termsUrl, ... }
  getSettings: async () => (await apiClient.post(store.info, {})).data.data,

  // Makes the order from the cart -> { order, payment }
  checkout: (cartToken, data) =>
    sendBooking(store.checkout, data, { 'Cart-Token': cartToken }),

  // Price of a stay in a hotel, homestay or villa. Mistakes are in `errors`: { place: text }
  getStayPrice: async (stay) => (await apiClient.post(hotels.quote, stay)).data.data,

  // -> { booking, payment }
  bookStay: (data) => sendBooking(hotels.book, data),
};
