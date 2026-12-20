import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FilterLayout } from '@/components/filters';
import { usePage } from '@/hooks/usePage';
import { usePackages } from '../api/packageQueries';
import CategoryBar from '../components/CategoryBar';
import OfferBox from '../components/OfferBox';
import PackageCard from '../components/PackageCard';
import PackageFilters from '../components/PackageFilters';
import PackageSearchBar from '../components/PackageSearchBar';
import {
  CATEGORIES,
  EMPTY_FILTERS,
  filterPackages,
  matchesPlace,
} from '../utils/packageFilters';

const PAGE_SIZE = 12;

/* /packages?to=Goa, /packages?category=honeymoon, /packages?page=2
   TODO (API): the list API has no search or filter options yet, so both work on the
   packages of the current page only. */
export default function PackageListingPage() {
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);
  const place = params.get('to')?.trim() ?? '';
  const category = CATEGORIES[params.get('category')];
  const heading = place ? `${place} Packages` : (category?.title ?? 'Holiday Packages');

  usePage({
    bodyClass: 'inner-page',
    title: `${heading} | Trip Quickly`,
    description: `${heading} from Trip Quickly: itinerary, price and travel dates.`,
  });

  const { data, isPending, isError, error, refetch } = usePackages({
    page,
    pageSize: PAGE_SIZE,
  });
  const all = data?.data ?? [];
  const pageCount = data?.meta?.pagination?.pageCount ?? 1;

  const found = all.filter(
    (item) =>
      (!place || matchesPlace(item, place)) && (!category || category.match(item)),
  );
  const nothingFound = all.length > 0 && found.length === 0;
  const packages = nothingFound ? all : found; // better to show the other tours than nothing
  const shown = filterPackages(packages, filters);

  const goToPage = (next) => {
    const search = new URLSearchParams(params);
    if (next > 1) search.set('page', String(next));
    else search.delete('page');
    setParams(search);
  };

  return (
    <>
      <PackageSearchBar
        key={params.toString()}
        title={heading}
        params={params}
        onSearch={setParams}
      />
      <CategoryBar />
      <FilterLayout
        filters={
          <PackageFilters packages={packages} filters={filters} onChange={setFilters} />
        }
        extra={<OfferBox />}
      >
        {isPending && (
          <p className="result-state" role="status">
            Loading packages...
          </p>
        )}

        {isError && (
          <div className="result-state" role="alert">
            <p>Unable to load packages: {error.message}</p>
            <button className="tq-btn" type="button" onClick={() => refetch()}>
              Try again
            </button>
          </div>
        )}

        {data && all.length === 0 && (
          <p className="result-state">No packages are available right now.</p>
        )}

        {nothingFound && (
          <p className="result-note" role="status">
            We don&apos;t have {heading} right now. Here are our other tours.
          </p>
        )}

        {packages.length > 0 && shown.length === 0 && (
          <div className="result-state">
            <p>No packages match these filters.</p>
            <button
              className="tq-btn"
              type="button"
              onClick={() => setFilters(EMPTY_FILTERS)}
            >
              Clear all filters
            </button>
          </div>
        )}

        {shown.length > 0 && (
          <ul className="tour-card-list">
            {shown.map((item) => (
              <PackageCard key={item.id} item={item} />
            ))}
          </ul>
        )}

        {(pageCount > 1 || page > 1) && (
          <nav className="pagination" aria-label="Packages pages">
            <button
              className="tq-btn"
              type="button"
              disabled={page <= 1}
              onClick={() => goToPage(Math.min(page - 1, pageCount))}
            >
              Previous
            </button>
            <span>
              Page {page} of {pageCount}
            </span>
            <button
              className="tq-btn"
              type="button"
              disabled={page >= pageCount}
              onClick={() => goToPage(page + 1)}
            >
              Next
            </button>
          </nav>
        )}
      </FilterLayout>
    </>
  );
}
