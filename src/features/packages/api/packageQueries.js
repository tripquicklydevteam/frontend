import { useQuery } from '@tanstack/react-query';
import { packageApi } from './packageApi';

export const packageKeys = {
  all: ['packages'],
  lists: () => [...packageKeys.all, 'list'],
  list: (filters) => [...packageKeys.lists(), filters],
  details: () => [...packageKeys.all, 'detail'],
  detail: (slug) => [...packageKeys.details(), slug],
};

export function usePackages(filters = {}) {
  return useQuery({
    queryKey: packageKeys.list(filters),
    queryFn: () => packageApi.getAll(filters),
    staleTime: 60_000,
  });
}

export function usePackageDetails(slug) {
  return useQuery({
    queryKey: packageKeys.detail(slug),
    queryFn: () => packageApi.getBySlug(slug),
    enabled: Boolean(slug),
  });
}
