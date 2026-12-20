import { delay } from '@/utils/delay';

/* DEMO: nothing is sent yet - there is no enquiry API.
   TODO (API): apiClient.post(API_ENDPOINTS.enquiries, data)
   The backend must deliver these to the sales team before the site goes live. */
export const enquiryApi = {
  // { type: 'tour' | 'hotel' | 'general' | 'customized', name, phone, ... }
  async send(data) {
    await delay(500);
    return { ok: true, data };
  },

  // "Get a Call Back?" on the tour and hotel pages
  async requestCallback({ phone, about }) {
    await delay(400);
    return { ok: true, phone, about };
  },
};
