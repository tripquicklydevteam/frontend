import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CityField, DateField, GuestField, RoomField } from '@/components/forms/search';
import { ROUTES } from '@/constants/routes';
import { addDaysISO, daysFromToday } from '@/utils/date';
import { useHotelPlaces } from '../api/hotelQueries';
import { toSearchQuery } from '../utils/hotelSearch';

const ANYWHERE = { name: 'Anywhere', sub: 'All places' };
const FIRST_CITY = 'Srinagar'; // chosen at first, when the API has it

// Search panel of the Hotels and Homestays pages. kind: 'hotel' | 'homestay'
export default function HotelSearchPanel({ title, placeholder, kind }) {
  const navigate = useNavigate();
  const { data: places = [] } = useHotelPlaces(kind);
  const [chosenCity, setCity] = useState(null);
  const city = chosenCity ?? places.find(({ name }) => name === FIRST_CITY) ?? ANYWHERE;
  const [checkin, setCheckin] = useState(daysFromToday(7));
  const [checkout, setCheckout] = useState(daysFromToday(9));
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState({ adults: 2, children: 0 });
  // at least 1 night
  const firstCheckout = addDaysISO(checkin || daysFromToday(0), 1);

  const onSubmit = (event) => {
    event.preventDefault();
    const search = toSearchQuery({
      kind,
      city: city.name === ANYWHERE.name ? '' : city.name,
      checkin,
      checkout,
      rooms,
      ...guests,
    });
    navigate(`${ROUTES.hotelSearch}?${search}`);
  };

  return (
    <div className="sub-nav-box hotel-search-box">
      <h1 className="hotel-search-title">{title}</h1>
      <form className="home-search hotel-form" onSubmit={onSubmit}>
        <div className="search-fields">
          <CityField
            label="City or Location"
            question="Which city or area?"
            placeholder={placeholder}
            listTitle="Popular Destinations"
            places={[ANYWHERE, ...places]}
            value={city}
            onChange={setCity}
          />
          <DateField
            label="Check-in Date"
            min={daysFromToday(0)}
            value={checkin}
            onChange={(date) => {
              setCheckin(date);
              if (date && checkout <= date) setCheckout(addDaysISO(date, 1));
            }}
          />
          <DateField
            label="Check-out Date"
            min={firstCheckout}
            value={checkout}
            onChange={(date) =>
              setCheckout(date && date < firstCheckout ? firstCheckout : date)
            }
          />
          <RoomField value={rooms} onChange={setRooms} />
          <GuestField value={guests} onChange={setGuests} maxAdults={30} />
        </div>
        <button type="submit" className="search-btn">
          <span>Search</span>
        </button>
      </form>
    </div>
  );
}
