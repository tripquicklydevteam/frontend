import { useState } from 'react';
import { format } from 'date-fns';
import {
  BannerCityField,
  BannerDateField,
  BannerPickField,
  SearchBanner,
} from '@/components/forms/banner';
import { addDaysISO, daysFromToday, parseDate } from '@/utils/date';
import { useHotelPlaces } from '../api/hotelQueries';
import { KINDS } from '../utils/hotelKinds';
import { MAX_GUESTS, MAX_ROOMS, toSearchQuery } from '../utils/hotelSearch';

// Banner + search of the hotel list. search: see readHotelSearch
export default function HotelSearchBar({ search, onSearch }) {
  const [form, setForm] = useState(search);
  const [openDate, setOpenDate] = useState(null); // 'checkin' | 'checkout'
  const { kind, city, checkin, checkout, rooms, adults, children } = form;
  const { data: places = [] } = useHotelPlaces(kind);
  const { title } = KINDS[kind];
  const set = (changes) => setForm((old) => ({ ...old, ...changes }));
  const short = (date) => format(parseDate(date), 'd MMM');

  return (
    <SearchBanner
      title={
        search.city ? (
          <>
            {title} in <span className="banner-city">{search.city}</span>
          </>
        ) : (
          `All ${title}`
        )
      }
      subtitle="Handpicked stays at the best price"
      summary={`${city.trim() || 'Anywhere'} · ${short(checkin)} – ${short(checkout)}`}
      formClassName="hotel-search"
      onSubmit={() => onSearch(toSearchQuery({ ...form, city: city.trim() }))}
    >
      <BannerCityField
        className="wide"
        label="City or Location"
        placeholder="Anywhere"
        places={places}
        listTitles={['Popular places', 'Matching places']}
        emptyText="No place found - press Search to look for it"
        value={city}
        onChange={(value) => set({ city: value })}
        onPick={() => setOpenDate('checkin')}
      />
      <BannerDateField
        label="Check-in Date"
        min={daysFromToday(0)}
        range={[checkin, checkout]}
        value={checkin}
        open={openDate === 'checkin'}
        onOpenChange={(open) => setOpenDate(open ? 'checkin' : null)}
        onChange={(date) => {
          // at least 1 night, then go straight to the check-out date
          set({
            checkin: date,
            ...(checkout <= date && { checkout: addDaysISO(date, 1) }),
          });
          setOpenDate('checkout');
        }}
      />
      <BannerDateField
        className="checkout-field"
        label="Check-out Date"
        min={addDaysISO(checkin, 1)}
        range={[checkin, checkout]}
        value={checkout}
        open={openDate === 'checkout'}
        onOpenChange={(open) => setOpenDate(open ? 'checkout' : null)}
        onChange={(date) => set({ checkout: date })}
      />
      <BannerPickField
        className="pick-field"
        label="Room"
        one="Room"
        max={MAX_ROOMS}
        value={rooms}
        onChange={(value) => set({ rooms: value })}
      />
      <BannerPickField
        className="pick-field"
        label="Guest"
        one="Guest"
        max={MAX_GUESTS}
        value={adults + children}
        // the number only: children of the first search stay when they fit
        onChange={(value) => {
          const kids = Math.min(children, value - 1);
          set({ adults: value - kids, children: kids });
        }}
      />
    </SearchBanner>
  );
}
