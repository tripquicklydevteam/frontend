import { useState } from 'react';
import Slider from '@/components/ui/Slider/Slider';
import { useHandpickedHotels } from '../api/hotelQueries';
import HotelCard from './HotelCard';

const BREAKPOINTS = [
  [1367, 3],
  [992, 2],
  [600, 1.15],
];

// Slider of hotel cards. kind: 'hotel' | 'homestay'
export default function HandpickedHotels({ title, kind }) {
  const { data: hotels = [], isPending } = useHandpickedHotels(kind);
  const [arrows, setArrows] = useState(null);

  return (
    <section className="hotel-list" id="hotels" aria-labelledby="hotel-list-title">
      <div className="hotel-list-head">
        <h2 id="hotel-list-title">{title}</h2>
        <div className="hotel-arrows" ref={setArrows} />
      </div>
      {isPending && <p className="hotel-list-note">Loading...</p>}
      {!isPending && hotels.length === 0 && (
        <p className="hotel-list-note">
          We could not load the list. Please try the search above.
        </p>
      )}
      {hotels.length > 0 && (
        <Slider
          className="hotel-slider"
          show={4}
          breakpoints={BREAKPOINTS}
          arrowsIn={arrows}
        >
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </Slider>
      )}
    </section>
  );
}
