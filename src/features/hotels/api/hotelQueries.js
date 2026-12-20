import { useQuery } from '@tanstack/react-query';
import { hotelApi } from './hotelApi';

export const hotelKeys = {
  all: ['hotels'],
  handpicked: (kind) => [...hotelKeys.all, 'handpicked', kind],
  search: (filters) => [...hotelKeys.all, 'search', filters],
  detail: (slug) => [...hotelKeys.all, 'detail', slug],
};

export function useHandpickedHotels(kind) {
  return useQuery({
    queryKey: hotelKeys.handpicked(kind),
    queryFn: () => hotelApi.getHandpicked(kind),
  });
}

export function useHotelSearch(filters) {
  return useQuery({
    queryKey: hotelKeys.search(filters),
    queryFn: () => hotelApi.search(filters),
  });
}

export function useHotelDetails(slug) {
  return useQuery({
    queryKey: hotelKeys.detail(slug),
    queryFn: () => hotelApi.getBySlug(slug),
  });
}
