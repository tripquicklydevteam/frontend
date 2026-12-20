import { HandpickedHotels, HotelSearchPanel } from '@/features/hotels';
import { usePage } from '@/hooks/usePage';
import Hero from '@/layouts/components/Hero';

export default function HomestaysPage() {
  usePage({
    bodyClass: 'home-page hotel-page homestay-page',
    title: 'Homestays & Villas | Trip Quickly',
    description:
      'Book homestays and villas in Srinagar, Pahalgam and across Kashmir with Trip Quickly.',
  });

  return (
    <>
      <Hero>
        <HotelSearchPanel
          title="Book Homestays & Villas"
          placeholder="City, area or homestay"
        />
      </Hero>
      <main>
        <HandpickedHotels
          title="Handpicked Homestays & Villas in Kashmir"
          kind="homestay"
        />
      </main>
    </>
  );
}
