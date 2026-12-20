import { useRef, useState } from 'react';
import {
  BannerCityField,
  BannerDateField,
  BannerPickField,
  SearchBanner,
} from '@/components/forms/banner';
import { BANNER_FROM_CITIES, BANNER_TO_CITIES } from '@/constants/places';
import { daysFromToday, parseDate } from '@/utils/date';
import { clamp } from '@/utils/number';

const MAX_GUESTS = 10;

// Banner + search of the package list. params: URLSearchParams of the page
export default function PackageSearchBar({ title, params, onSearch }) {
  const today = daysFromToday(0);
  const urlDate = params.get('date');
  const urlGuests =
    Number(params.get('guest')) ||
    Number(params.get('adults')) + Number(params.get('children'));

  const toRef = useRef(null);
  const [from, setFrom] = useState(params.get('from') ?? 'Kolkata');
  const [to, setTo] = useState(params.get('to') ?? '');
  const [date, setDate] = useState(
    parseDate(urlDate) && urlDate >= today ? urlDate : daysFromToday(1),
  );
  const [guests, setGuests] = useState(clamp(urlGuests || 2, 1, MAX_GUESTS));
  const [dateOpen, setDateOpen] = useState(false);

  return (
    <SearchBanner
      title={title}
      subtitle="Explore an amazing tour"
      summary={`${from.trim() || 'Anywhere'} to ${to.trim() || 'Anywhere'}`}
      onSubmit={() => onSearch({ from: from.trim(), to: to.trim(), date, guest: guests })}
    >
      <BannerCityField
        label="Starting From"
        placeholder="Enter city"
        places={BANNER_FROM_CITIES}
        value={from}
        onChange={setFrom}
        onPick={() => toRef.current.focus()}
      />
      <BannerCityField
        label="Going To"
        placeholder="Enter destination"
        places={BANNER_TO_CITIES}
        ref={toRef}
        value={to}
        onChange={setTo}
      />
      <BannerDateField
        label="Starting Date"
        dateFormat="dd/MM/yyyy"
        min={today}
        value={date}
        open={dateOpen}
        onOpenChange={setDateOpen}
        onChange={setDate}
      />
      <BannerPickField
        label="Guest"
        one="Adult"
        max={MAX_GUESTS}
        className="guest-field"
        value={guests}
        onChange={setGuests}
      />
    </SearchBanner>
  );
}
