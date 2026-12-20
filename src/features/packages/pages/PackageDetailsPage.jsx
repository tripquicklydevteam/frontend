import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import DetailTabs from '@/components/detail/DetailTabs';
import MobileBookBar from '@/components/detail/MobileBookBar';
import { CancellationPolicy, PaymentPolicy } from '@/components/detail/PolicyBox';
import PageMessage from '@/components/common/PageMessage';
import { ROUTES } from '@/constants/routes';
import { CallbackBox } from '@/features/enquiry';
import { usePage } from '@/hooks/usePage';
import { useTabs } from '@/hooks/useTabs';
import { daysFromToday, formatDate } from '@/utils/date';
import { formatCurrency } from '@/utils/formatCurrency';
import { mediaUrl } from '@/utils/mediaUrl';
import { usePackageDetails } from '../api/packageQueries';
import DayNight from '../components/DayNight';
import HighlightTab from '../components/HighlightTab';
import IncludeTab from '../components/IncludeTab';
import Itinerary from '../components/Itinerary';
import PriceBox from '../components/PriceBox';
import SimilarTours from '../components/SimilarTours';
import { getPrice } from '../utils/packageInfo';

export default function PackageDetailsPage() {
  const { slug } = useParams();
  const { data, isPending, isError } = usePackageDetails(slug);
  const item = data?.data;

  usePage({
    bodyClass: 'inner-page detail-page',
    title: item?.seo?.meta_title || `${item?.title ?? 'Holiday Package'} | Trip Quickly`,
    description: item?.seo?.meta_description || item?.excerpt || undefined,
  });

  if (isPending) return <div className="page-loading">Loading package...</div>;
  if (isError || !item) {
    return (
      <PageMessage
        title="We could not open this package"
        role="alert"
        action={
          <Link className="tq-btn" to={ROUTES.packages}>
            See all packages
          </Link>
        }
      >
        <p>It may have been removed, or there is a connection problem.</p>
      </PageMessage>
    );
  }
  // key: start fresh (tabs, closed days) when another tour is opened from "Similar Tour"
  return <PackageDetails key={item.slug} item={item} />;
}

function PackageDetails({ item }) {
  const priceRef = useRef(null);
  const tabs = useTabs(['itinerary', 'include', 'policy', 'highlight']);
  const image = item.featured_image;
  const dates = (item.package_data?.travel_dates ?? [])
    .filter(({ date }) => date >= daysFromToday(0))
    .slice(0, 5);
  // TODO (API): open the booking / payment page when the bookings API is ready
  const bookTo = `${ROUTES.enquiry}?type=tour&place=${encodeURIComponent(item.title.trim())}`;

  return (
    <>
      <section className="detail-head">
        <div className="detail-title">
          <h1>{item.title}</h1>
          <DayNight item={item} />
        </div>
        {dates.length > 0 && (
          <ul className="detail-stay" aria-label="Travel dates">
            {dates.map(({ date, seats }) => (
              <li key={date}>
                {formatDate(date)} {seats > 0 && <span>{seats} seats</span>}
              </li>
            ))}
          </ul>
        )}
      </section>

      {image?.absoluteUrl && (
        <section className="detail-banner">
          <img
            src={mediaUrl(image.absoluteUrl)}
            srcSet={mediaUrl(image.srcset)}
            sizes="100vw"
            alt={image.alternativeText || item.title}
          />
        </section>
      )}

      <section className="detail-body">
        <div className="detail-main">
          <DetailTabs
            control={tabs}
            tabs={[
              {
                id: 'itinerary',
                icon: '/images/itinerary-icon.png',
                label: 'Itinerary',
                content: <Itinerary days={item.itinerary} />,
              },
              {
                id: 'include',
                icon: '/images/include-exclude-icon.png',
                label: (
                  <>
                    Include/
                    <wbr />
                    Exclude
                  </>
                ),
                content: <IncludeTab item={item} />,
              },
              {
                id: 'policy',
                icon: '/images/policy-icon.png',
                label: 'Policy',
                content: (
                  <>
                    <PaymentPolicy />
                    <CancellationPolicy />
                  </>
                ),
              },
              {
                id: 'highlight',
                icon: '/images/tour-highlights-icon.png',
                label: 'Tour Highlights',
                content: <HighlightTab item={item} />,
              },
            ]}
          />
        </div>
        <aside className="detail-side">
          <PriceBox item={item} bookTo={bookTo} ref={priceRef} />
          <CallbackBox about={item.title} />
        </aside>
      </section>

      <SimilarTours currentSlug={item.slug} />

      <MobileBookBar
        watch={priceRef}
        label="Cost per Adult"
        price={formatCurrency(getPrice(item.pricing).price, item.pricing?.currency)}
      >
        <Link to={bookTo} className="book-btn">
          Book Now
        </Link>
      </MobileBookBar>
    </>
  );
}
