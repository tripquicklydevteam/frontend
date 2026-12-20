import { useState } from 'react';
import { createSearchParams, useNavigate } from 'react-router-dom';
import { CityField, DateField, GuestField } from '@/components/forms/search';
import { DESTINATIONS, START_CITIES } from '@/constants/places';
import { ROUTES } from '@/constants/routes';
import { daysFromToday } from '@/utils/date';

// Starting City | Going City | Travel Date | Guest -> package list
export default function SearchTab() {
  const navigate = useNavigate();
  const [from, setFrom] = useState(START_CITIES[0]);
  const [to, setTo] = useState(DESTINATIONS.find(({ name }) => name === 'Goa'));
  const [date, setDate] = useState(daysFromToday(7));
  const [guests, setGuests] = useState({ adults: 2, children: 0 });

  const onSubmit = (event) => {
    event.preventDefault();
    const search = createSearchParams({ from: from.name, to: to.name, date, ...guests });
    navigate(`${ROUTES.packages}?${search}`);
  };

  return (
    <form className="home-search" onSubmit={onSubmit}>
      <div className="search-fields">
        <CityField
          label="Starting City"
          question="Where are you starting from?"
          placeholder="Type a city"
          listTitle="Popular Cities"
          places={START_CITIES}
          value={from}
          onChange={setFrom}
        />
        <CityField
          label="Going City"
          question="Where do you want to go?"
          placeholder="Want to go"
          listTitle="Popular Places"
          places={DESTINATIONS}
          value={to}
          onChange={setTo}
        />
        <DateField
          label="Travel Date"
          min={daysFromToday(0)}
          value={date}
          onChange={setDate}
        />
        <GuestField value={guests} onChange={setGuests} />
      </div>
      <button type="submit" className="search-btn">
        <span>Search</span>
      </button>
    </form>
  );
}
