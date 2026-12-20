import { useEffect, useRef } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import PageMessage from '@/components/common/PageMessage';
import DetailTabs from '@/components/detail/DetailTabs';
import MobileBookBar from '@/components/detail/MobileBookBar';
import { PaymentPolicy } from '@/components/detail/PolicyBox';
import Icon from '@/components/ui/Icon/Icon';
import StarRating from '@/components/ui/StarRating/StarRating';
import { ROUTES } from '@/constants/routes';
import { CallbackBox } from '@/features/enquiry';
import { usePage } from '@/hooks/usePage';
import { useTabs } from '@/hooks/useTabs';
import { formatCurrency } from '@/utils/formatCurrency';
import { scrollToElement } from '@/utils/scroll';
import { useHotelDetails } from '../api/hotelQueries';
import HotelGallery from '../components/HotelGallery';
import HotelPriceBox from '../components/HotelPriceBox';
import RoomTable from '../components/RoomTable';

const TAB_IDS = ['rooms', 'amenities', 'location', 'policy'];

export default function HotelDetailPage() {
  const { slug } = useParams();
  const { data: hotel, isPending } = useHotelDetails(slug);

  usePage({
    bodyClass: 'inner-page detail-page hotel-detail-page',
    title: hotel ? `${hotel.name}, ${hotel.city} | Trip Quickly` : 'Hotel | Trip Quickly',
    description: hotel
      ? `${hotel.name}, ${hotel.address}: rooms, prices and photos.`
      : undefined,
  });

  if (isPending) return <div className="page-loading">Loading hotel...</div>;
  if (!hotel) {
    return (
      <PageMessage
        title="We could not open this hotel"
        role="alert"
        action={
          <Link className="tq-btn" to={ROUTES.hotels}>
            See all hotels
          </Link>
        }
      >
        <p>It may have been removed, or there is a connection problem.</p>
      </PageMessage>
    );
  }
  return <HotelDetails key={hotel.id} hotel={hotel} />;
}

function HotelDetails({ hotel }) {
  const priceRef = useRef(null);
  // links: #room-suite opens that room, #tab-location opens that tab
  const hash = useLocation().hash.slice(1);
  const room = hotel.rooms.find(({ id }) => id === hash);
  const hashTab = TAB_IDS.find((id) => hash === `tab-${id}` || hash === id);
  const tabs = useTabs(TAB_IDS, { initial: hashTab ?? 'rooms' });
  const cheapest = hotel.rooms.reduce((a, b) => (b.price < a.price ? b : a));
  // TODO (API): open the booking / payment page when the bookings API is ready
  const bookTo = `${ROUTES.enquiry}?type=hotel&place=${encodeURIComponent(hotel.city)}`;

  const roomId = room?.id;
  useEffect(() => {
    if (roomId) scrollToElement(document.getElementById(roomId));
  }, [roomId]);

  // "Book Now": open the Rooms tab so the guest picks a room
  const showRooms = (event) => {
    event.preventDefault();
    tabs.select('rooms');
    scrollToElement(document.querySelector('.detail-tab'));
  };

  return (
    <>
      <section className="detail-head hotel-head">
        <div className="detail-title">
          <h1>{hotel.name}</h1>
          <StarRating rating={hotel.stars} label={`${hotel.stars} star hotel`} />
        </div>
        <p className="hotel-address">
          <Icon name="pin" />
          {hotel.address}
        </p>
        {hotel.nearby.length > 0 && (
          <div className="hotel-nearby">
            <span className="nearby-label">Nearby:</span>
            <ul>
              {hotel.nearby.map(({ name, distance }) => (
                <li key={name}>
                  {name} {distance && <span>{distance}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <HotelGallery photos={hotel.photos} />

      <section className="detail-body">
        <div className="detail-main">
          <DetailTabs
            control={tabs}
            tabs={[
              {
                id: 'rooms',
                icon: '/images/room-icon.png',
                label: 'Rooms',
                content: <RoomTable hotel={hotel} bookTo={bookTo} highlightId={roomId} />,
              },
              {
                id: 'amenities',
                icon: '/images/amenities-icon.png',
                label: 'Amenities',
                content: (
                  <ul className="amenity-grid">
                    {hotel.amenities.map(({ icon, label }) => (
                      <li key={label}>
                        <Icon name={icon} />
                        {label}
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                id: 'location',
                icon: '/images/g-map-icon.png',
                label: 'Location',
                // the map loads only when this tab is opened
                content: tabs.active === 'location' && (
                  <div className="map-box">
                    <iframe
                      src={hotel.mapUrl}
                      title={`${hotel.name} on Google Maps`}
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                ),
              },
              {
                id: 'policy',
                icon: '/images/policy-icon.png',
                label: (
                  <>
                    Booking <wbr />
                    Policy
                  </>
                ),
                content: <PaymentPolicy />,
              },
            ]}
          />
        </div>
        <aside className="detail-side">
          <HotelPriceBox
            hotel={hotel}
            room={cheapest}
            onBook={showRooms}
            ref={priceRef}
          />
          <CallbackBox about={hotel.name} />
        </aside>
      </section>

      <MobileBookBar
        watch={priceRef}
        label="Lowest price per night"
        price={formatCurrency(cheapest.price)}
      >
        <a href="#tab-rooms" className="book-btn" onClick={showRooms}>
          Book Now
        </a>
      </MobileBookBar>
    </>
  );
}
