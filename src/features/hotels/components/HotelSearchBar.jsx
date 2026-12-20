import { useState } from 'react';
import { format } from 'date-fns';
import {
  BannerCityField,
  BannerDateField,
  BannerPickField,
  SearchBanner,
} from '@/components/forms/banner';
import { BANNER_HOTEL_CITIES } from '@/constants/places';
import { addDaysISO, daysFromToday, parseDate } from '@/utils/date';
import { MAX_GUESTS, MAX_ROOMS } from '../utils/hotelSearch';

// Banner + search of the hotel list. search: { city, checkin, checkout, rooms, guests }
export default function HotelSearchBar({ search, onSearch }) {
  const [form, setForm] = useState(search);
  const [openDate, setOpenDate] = useState(null); // 'checkin' | 'checkout'
  const { city, checkin, checkout, rooms, guests } = form;
  const set = (changes) => setForm((old) => ({ ...old, ...changes }));
  const short = (date) => format(parseDate(date), 'd MMM');

  return (
    <SearchBanner
      title={
        <>
          Hotels in <span className="banner-city">{search.city}</span>
        </>
      }
      subtitle="Handpicked stays at the best price"
      summary={`${city.trim() || 'Anywhere'} · ${short(checkin)} – ${short(checkout)}`}
      formClassName="hotel-search"
      onSubmit={() => onSearch({ ...form, city: city.trim() })}
    >
      <BannerCityField
        className="wide"
        label="City or Location"
        placeholder="City, area or hotel"
        places={BANNER_HOTEL_CITIES}
        listTitles={['Popular places', 'Matching places']}
        emptyText="No place found - press Search to look for it"
        required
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
        value={guests}
        onChange={(value) => set({ guests: value })}
      />
    </SearchBanner>
  );
}
