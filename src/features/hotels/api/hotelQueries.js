import { useQuery } from '@tanstack/react-query';
import { hotelApi } from './hotelApi';

export const hotelKeys = {
  all: ['hotels'],
  places: (kind) => [...hotelKeys.all, 'places', kind],
  handpicked: (kind) => [...hotelKeys.all, 'handpicked', kind],
  search: (search) => [...hotelKeys.all, 'search', search],
  detail: (slug, stay) => [...hotelKeys.all, 'detail', slug, stay],
};

export function useHotelPlaces(kind) {
  return useQuery({
    queryKey: hotelKeys.places(kind),
    queryFn: () => hotelApi.getPlaces(kind),
    staleTime: 60 * 60 * 1000,
  });
}

export function useHandpickedHotels(kind) {
  return useQuery({
    queryKey: hotelKeys.handpicked(kind),
    queryFn: () => hotelApi.getHandpicked(kind),
  });
}

export function useHotelSearch(search) {
  const places = useHotelPlaces(search.kind);
  return useQuery({
    queryKey: hotelKeys.search(search),
    queryFn: () => hotelApi.search(search, places.data ?? []),
    enabled: !places.isPending, // without the places it still searches by text
  });
}

// stay: { checkin, checkout, rooms, adults, children }
export function useHotelDetails(slug, { checkin, checkout, rooms, adults, children }) {
  const stay = { checkin, checkout, rooms, adults, children };
  return useQuery({
    queryKey: hotelKeys.detail(slug, stay),
    queryFn: () => hotelApi.getBySlug(slug, stay),
    // keep the page while the prices for other dates load
    placeholderData: (old) => (old?.id === slug ? old : undefined),
  });
}
