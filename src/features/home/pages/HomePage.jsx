import { usePage } from '@/hooks/usePage';
import Hero from '@/layouts/components/Hero';
import CategoryMenu from '../components/CategoryMenu';
import ExploreMore from '../components/ExploreMore';
import FaqSection from '../components/FaqSection';
import HolidaySearch from '../components/HolidaySearch';
import InternationalTours from '../components/InternationalTours';
import NorthEastTours from '../components/NorthEastTours';
import PopularDestinations from '../components/PopularDestinations';
import TopDestinations from '../components/TopDestinations';

export default function HomePage() {
  usePage({
    bodyClass: 'home-page',
    title: 'Trip Quickly | Holiday Packages, Hotels, Flights & More',
    description:
      'Book holiday packages, group tours, honeymoon trips, hotels, cars, buses and flights with Trip Quickly.',
  });

  return (
    <>
      <Hero bottom={<CategoryMenu />}>
        <HolidaySearch />
      </Hero>
      <main>
        <NorthEastTours />
        <ExploreMore />
        <InternationalTours />
        <TopDestinations />
        <PopularDestinations />
        <FaqSection />
      </main>
    </>
  );
}
