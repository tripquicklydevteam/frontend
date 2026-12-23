import apiClient from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/apiEndpoints';

const { cart } = API_ENDPOINTS.store;

/* The server's cart for one open booking page. It has one line: this tour. All prices come
   from here. The calls wait for each other, so quick clicks can't mix up the answers. */
export function createCartSession() {
  let token = null;
  let lineKey = null;
  let queue = Promise.resolve();

  const send = async (method, url, data) => {
    const answer = await apiClient.request({
      method,
      url,
      data,
      withAuth: true,
      headers: token ? { 'Cart-Token': token } : {},
    });
    const result = answer.data.data;
    token = result.token ?? token;
    lineKey = result.items?.[0]?.key ?? null;
    return result;
  };

  const inOrder = (task) => {
    const run = queue.then(task);
    queue = run.catch(() => {});
    return run;
  };

  return {
    getToken: () => token,

    // selection: { type, id, travelDate, quantity, variant }
    setLine: (selection) =>
      inOrder(async () => {
        const { type, id, ...line } = selection;
        if (lineKey) {
          try {
            return await send('patch', cart.item(lineKey), line);
          } catch (error) {
            // 422: not possible (e.g. too many persons). Others: the cart has expired
            if (![400, 404, 410].includes(error.response?.status)) throw error;
            token = null;
          }
        }
        if (!token) await send('post', cart.create, {});
        return send('post', cart.items, { type, id, ...line });
      }),

    addCoupon: (code) => inOrder(() => send('post', cart.coupons, { code })),
    removeCoupon: (code) => inOrder(() => send('delete', cart.coupon(code))),
  };
}
