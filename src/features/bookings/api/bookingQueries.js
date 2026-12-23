import { useState } from 'react';
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { bookingApi } from './bookingApi';
import { createCartSession } from './cartSession';

export const useStoreSettings = () =>
  useQuery({ queryKey: ['store', 'settings'], queryFn: bookingApi.getSettings });

/* Price of a stay. request: see toQuote. modes: the ways to pay that work now. */
export function useStayPrice(request) {
  const getPrice = (body, options) => ({
    queryKey: ['stay-price', body],
    queryFn: () => bookingApi.getStayPrice(body),
    placeholderData: keepPreviousData,
    staleTime: 0,
    retry: false,
    ...options,
  });
  const query = useQuery(getPrice(request));
  const quote = query.isError ? null : query.data;
  const allModes = quote?.payModes ?? [];

  // The API also names online payment when it is switched off, so ask if it has a method
  const online = useQuery(
    getPrice(
      { ...request, payMode: 'online' },
      { enabled: allModes.some(({ id }) => id === 'online') },
    ),
  );
  const canPayOnline = online.data?.paymentMethods?.length > 0;

  return {
    quote,
    modes: allModes.filter(({ id }) => id === 'hotel' || canPayOnline),
    error: query.error,
    isUpdating: query.isFetching,
  };
}

/* Price of the selection. While a new price is loading, the last one stays in `cart` and
   isUpdating is true. */
export function useCart(selection) {
  const queryClient = useQueryClient();
  const [session] = useState(createCartSession);
  const [cartId] = useState(() => crypto.randomUUID?.() ?? String(Math.random()));
  const queryKey = ['cart', cartId, selection];
  const query = useQuery({
    queryKey,
    queryFn: () => session.setLine(selection),
    placeholderData: keepPreviousData,
    staleTime: 0,
    gcTime: 0,
    retry: false,
  });

  const changeCoupon = async (change) => {
    const cart = await change();
    queryClient.setQueryData(queryKey, cart);
  };

  return {
    cart: query.isError ? null : query.data,
    error: query.error,
    isUpdating: query.isFetching,
    getToken: session.getToken,
    addCoupon: (code) => changeCoupon(() => session.addCoupon(code)),
    removeCoupon: (code) => changeCoupon(() => session.removeCoupon(code)),
  };
}
