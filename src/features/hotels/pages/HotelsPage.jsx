import { usePage } from '@/hooks/usePage';
import Hero from '@/layouts/components/Hero';
import FeaturedHotel from '../components/FeaturedHotel';
import HandpickedHotels from '../components/HandpickedHotels';
import HotelSearchPanel from '../components/HotelSearchPanel';

export default function HotelsPage() {
  usePage({
    bodyClass: 'home-page hotel-page',
    title: 'Hotels & Resorts | Trip Quickly',
    description:
      'Book hotels and resorts in Srinagar, Pahalgam and across Kashmir with Trip Quickly. Stay at our own Trip Quickly Habak Resort on Hazratbal Road, Srinagar.',
  });

  return (
    <>
      <Hero>
        <HotelSearchPanel
          title="Book Hotels & Resorts"
          placeholder="City, area or hotel"
          kind="hotel"
        />
      </Hero>
      <main>
        <FeaturedHotel />
        <HandpickedHotels title="Handpicked Hotels" kind="hotel" />
      </main>
    </>
  );
}
