import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FilterLayout } from '@/components/filters';
import { usePage } from '@/hooks/usePage';
import { useHotelSearch } from '../api/hotelQueries';
import HotelFilters from '../components/HotelFilters';
import HotelRow from '../components/HotelRow';
import HotelSearchBar from '../components/HotelSearchBar';
import { EMPTY_FILTERS, filterHotels, SORTS } from '../utils/hotelFilters';
import { readHotelSearch } from '../utils/hotelSearch';

// /hotels/search?city=Goa&checkin=2027-01-10&checkout=2027-01-12&rooms=1&guests=2
export default function HotelListPage() {
  const [params, setParams] = useSearchParams();
  const search = readHotelSearch(params);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sort, setSort] = useState('popular');
  const { data: hotels = [], isPending, isError, refetch } = useHotelSearch(search);

  usePage({
    bodyClass: 'inner-page hotel-list-page',
    title: `Hotels in ${search.city} | Trip Quickly`,
    description: `Compare hotels in ${search.city} and book with Trip Quickly.`,
  });

  const shown = filterHotels(hotels, filters).sort(SORTS[sort][1]);

  return (
    <>
      <HotelSearchBar key={params.toString()} search={search} onSearch={setParams} />
      <FilterLayout
        className="hotel-results"
        filters={<HotelFilters hotels={hotels} filters={filters} onChange={setFilters} />}
      >
        {isPending && (
          <p className="result-state" role="status">
            Loading hotels...
          </p>
        )}

        {isError && (
          <div className="result-state" role="alert">
            <p>Unable to load the hotels.</p>
            <button type="button" className="tq-btn" onClick={() => refetch()}>
              Try again
            </button>
          </div>
        )}

        {!isPending && !isError && (
          <>
            <div className="result-head">
              <p className="result-count" aria-live="polite">
                <strong>{shown.length}</strong>{' '}
                <span className="result-word">
                  {shown.length === 1 ? 'hotel' : 'hotels'}
                </span>{' '}
                found in <span className="result-city">{search.city}</span>
              </p>
              <label className="sort-box">
                Sort by{' '}
                <select
                  className="sort-select"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                >
                  {Object.entries(SORTS).map(([key, [label]]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <ul className="hotel-row-list">
              {shown.map((hotel) => (
                <HotelRow key={hotel.id} hotel={hotel} />
              ))}
            </ul>
            {shown.length === 0 && (
              <div className="no-result">
                <p>No hotels match these filters.</p>
                <button
                  type="button"
                  className="filter-clear"
                  onClick={() => setFilters(EMPTY_FILTERS)}
                >
                  Clear all filters
                </button>
              </div>
            )}
          </>
        )}
      </FilterLayout>
    </>
  );
}
