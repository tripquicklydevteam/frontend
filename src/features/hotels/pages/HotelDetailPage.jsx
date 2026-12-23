import { useEffect, useRef } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import PageMessage from '@/components/common/PageMessage';
import DetailTabs from '@/components/detail/DetailTabs';
import MobileBookBar from '@/components/detail/MobileBookBar';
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
import StayBar from '../components/StayBar';
import { amenityIcon } from '../utils/hotelData';
import { readHotelSearch, toStayQuery } from '../utils/hotelSearch';

const TAB_IDS = ['rooms', 'amenities', 'location', 'policy'];

// Hotels, homestays and villas: /hotels/:slug?checkin=...&checkout=...&rooms=1&adults=2
export default function HotelDetailPage() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const stay = readHotelSearch(params);
  const { data: hotel, isPending, isPlaceholderData } = useHotelDetails(slug, stay);

  usePage({
    bodyClass: 'inner-page detail-page hotel-detail-page',
    title: hotel ? `${hotel.name}, ${hotel.city} | Trip Quickly` : 'Hotel | Trip Quickly',
    description: hotel
      ? `${hotel.name}, ${hotel.address}: rooms, prices and photos.`
      : undefined,
  });

  if (isPending) return <div className="page-loading">Loading...</div>;
  if (!hotel) {
    return (
      <PageMessage
        title="We could not open this page"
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
  return (
    <HotelDetails
      key={hotel.id}
      hotel={hotel}
      stay={stay}
      isUpdating={isPlaceholderData}
      onStayChange={(changed) =>
        setParams(toStayQuery(changed), { replace: true, preventScrollReset: true })
      }
    />
  );
}

function HotelDetails({ hotel, stay, isUpdating, onStayChange }) {
  const priceRef = useRef(null);
  // links: #room-1-2 opens that room, #tab-location opens that tab
  const hash = useLocation().hash.slice(1);
  const room = hotel.offers.find(({ id }) => id === hash);
  const hashTab = TAB_IDS.find((id) => hash === `tab-${id}` || hash === id);
  const tabs = useTabs(TAB_IDS, { initial: hashTab ?? 'rooms' });
  const cheapest = hotel.offers
    .filter(({ problem }) => !problem)
    .toSorted((a, b) => a.price - b.price)[0];
  const stayQuery = toStayQuery(stay);

  const roomId = room?.id;
  useEffect(() => {
    if (roomId) scrollToElement(document.getElementById(roomId));
  }, [roomId]);

  // open the Rooms tab so the guest picks a room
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
          {hotel.stars > 0 && (
            <StarRating rating={hotel.stars} label={`${hotel.stars} star`} />
          )}
        </div>
        <p className="hotel-address">
          <Icon name="pin" />
          {hotel.address}
        </p>
        {hotel.highlights.length > 0 && (
          <div className="hotel-nearby">
            <span className="nearby-label">Highlights:</span>
            <ul>
              {hotel.highlights.map((text) => (
                <li key={text}>{text}</li>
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
                content: (
                  <>
                    <StayBar
                      stay={stay}
                      isUpdating={isUpdating}
                      onChange={onStayChange}
                    />
                    <RoomTable hotel={hotel} stayQuery={stayQuery} highlightId={roomId} />
                  </>
                ),
              },
              {
                id: 'amenities',
                icon: '/images/amenities-icon.png',
                label: 'Amenities',
                content: (
                  <>
                    {hotel.about && <p className="hotel-about">{hotel.about}</p>}
                    <ul className="amenity-grid">
                      {hotel.amenities.map(({ key, label }) => (
                        <li key={key}>
                          <Icon name={amenityIcon(key)} />
                          {label}
                        </li>
                      ))}
                    </ul>
                  </>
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
                content: (
                  <div className="policy-box">
                    <h3>Booking Policy</h3>
                    <ul className="tick-list">
                      {hotel.rules.map(([name, text]) => (
                        <li key={name}>
                          <strong>{name}:</strong> {text}
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              },
            ]}
          />
        </div>
        <aside className="detail-side">
          <HotelPriceBox
            hotel={hotel}
            offer={cheapest}
            onBook={showRooms}
            ref={priceRef}
          />
          <CallbackBox about={hotel.name} />
        </aside>
      </section>

      <MobileBookBar
        watch={priceRef}
        label={cheapest ? 'Lowest price per night' : 'For these dates'}
        price={cheapest ? formatCurrency(cheapest.price) : 'No room'}
      >
        <a href="#tab-rooms" className="book-btn" onClick={showRooms}>
          {cheapest ? 'Book Now' : 'Change Dates'}
        </a>
      </MobileBookBar>
    </>
  );
}
