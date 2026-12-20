import { useState } from 'react';
import { createSearchParams, useNavigate } from 'react-router-dom';
import { CityField, DateField, GuestField, RoomField } from '@/components/forms/search';
import { HOTEL_CITIES } from '@/constants/places';
import { ROUTES } from '@/constants/routes';
import { addDaysISO, daysFromToday } from '@/utils/date';

// Search panel of the Hotels and Homestays pages
export default function HotelSearchPanel({ title, placeholder }) {
  const navigate = useNavigate();
  const [city, setCity] = useState(HOTEL_CITIES[0]);
  const [checkin, setCheckin] = useState(daysFromToday(7));
  const [checkout, setCheckout] = useState(daysFromToday(9));
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState({ adults: 2, children: 0 });
  // at least 1 night
  const firstCheckout = addDaysISO(checkin || daysFromToday(0), 1);

  const onSubmit = (event) => {
    event.preventDefault();
    const search = createSearchParams({
      city: city.name,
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
            places={HOTEL_CITIES}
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
