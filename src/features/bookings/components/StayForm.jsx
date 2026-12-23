import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { PHONES } from '@/constants/site';
import { ROUTES } from '@/constants/routes';
import { useWallet } from '@/features/account';
import { countNights, MAX_ROOMS, splitGuests, toStayQuery } from '@/features/hotels';
import { API_ENDPOINTS } from '@/services/api/apiEndpoints';
import { useAuthStore } from '@/store/authStore';
import { formatDate } from '@/utils/date';
import { money } from '@/utils/formatCurrency';
import { formatNumber, plural } from '@/utils/number';
import { bookingApi } from '../api/bookingApi';
import { useStayPrice } from '../api/bookingQueries';
import { useFinishBooking } from '../hooks/useFinishBooking';
import { bookingSchema } from '../schemas/bookingSchema';
import { getUsableCoins } from '../utils/booking';
import { hasAllAges, newRoom, toQuote, toStayBooking } from '../utils/stay';
import ChoiceList from './ChoiceList';
import ContactCard from './ContactCard';
import CouponBox from './CouponBox';
import ExtrasCard from './ExtrasCard';
import StayCard from './StayCard';
import StayPrice from './StayPrice';

// Booking of a hotel, homestay or villa. offers: the rooms that are free, first: the chosen one
export default function StayForm({ hotel, stay, offers, first, profile }) {
  const finish = useFinishBooking();
  const phone = useAuthStore((state) => state.user?.phone);
  const { data: wallet } = useWallet();

  const [offer, setOffer] = useState(first);
  const [rooms, setRooms] = useState(() =>
    splitGuests(stay).map(({ adults, children }) => newRoom(adults, children)),
  );
  const [extras, setExtras] = useState({});
  const [coupon, setCoupon] = useState('');
  const [chosenMode, setMode] = useState(null);
  const [useCoins, setUseCoins] = useState(false);
  const [error, setError] = useState('');

  const request = toQuote({
    hotelId: hotel.apiId,
    ...stay,
    offer,
    rooms,
    extras,
    coupon,
    payMode: chosenMode,
  });
  const { quote, modes, error: quoteError, isUpdating } = useStayPrice(request);

  const form = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
      travellers: [],
      note: '',
      terms: false,
    },
  });
  const { isSubmitting } = form.formState;

  const nights = countNights(stay.checkin, stay.checkout);
  const method = quote?.paymentMethods?.[0]?.id;
  const usableCoins = getUsableCoins(wallet, quote?.totals?.total, 'canUseForHotels');
  const coins = useCoins ? usableCoins : 0;
  const problems = Object.values(quote?.errors ?? {});
  const canBook = Boolean(quote?.ok && method) && !isUpdating;

  // every change clears the message of the last try
  const change = (setter) => (value) => {
    setError('');
    setter(value);
  };

  const book = async (values) => {
    setError('');
    if (!hasAllAges(rooms)) {
      setError('Please choose the age of every child.');
      return;
    }
    let result;
    try {
      result = await bookingApi.bookStay(
        toStayBooking({
          quote: request,
          payMode: quote.payMode,
          method,
          form: values,
          phone,
          coins,
        }),
      );
    } catch (problem) {
      setError(problem.message);
      return;
    }
    const { booking, payment } = result;
    await finish({
      payment,
      verifyUrl: API_ENDPOINTS.hotels.verify(booking.key),
      summary: {
        number: booking.number,
        rows: [
          [hotel.kind === 'hotel' ? 'Hotel' : 'Homestay & Villa', hotel.name],
          ['Check-in', formatDate(booking.checkIn)],
          ['Check-out', formatDate(booking.checkOut)],
          ['Rooms', `${rooms.length} × ${offer.name}`],
          ['Guests', plural(booking.adults + booking.children, 'guest')],
        ],
        total: booking.total,
        dueNow: booking.payNow ?? 0,
      },
    });
  };

  return (
    <main className="book-wrap">
      <div className="account-head">
        <p className="account-crumb">
          <Link to={`${ROUTES.hotel(hotel.id)}?${toStayQuery(stay)}`}>{hotel.name}</Link>{' '}
          / Booking
        </p>
        <h1>Book Your Stay</h1>
      </div>
      <form className="book-form" noValidate onSubmit={form.handleSubmit(book)}>
        {/* the booking can't be changed any more while it is being sent */}
        <fieldset className="book-main" disabled={isSubmitting}>
          <StayCard
            hotel={hotel}
            stay={stay}
            nights={nights}
            backTo={`${ROUTES.hotel(hotel.id)}?${toStayQuery(stay)}`}
            offers={offers}
            offer={offer}
            rooms={rooms}
            maxRooms={Math.min(MAX_ROOMS, offer.roomsLeft ?? MAX_ROOMS)}
            onOffer={change((id) => {
              setOffer(offers.find((one) => one.id === id));
              setMode(null); // another rate can have other ways to pay
            })}
            onRooms={change(setRooms)}
          />
          {quote?.availableStayPackages?.length > 0 && (
            <ExtrasCard
              extras={quote.availableStayPackages}
              value={extras}
              onChange={change(setExtras)}
            />
          )}
          <ContactCard
            form={form}
            phone={phone}
            travellerCount={0}
            noteLabel="Special requests (optional)"
          />
          {quote && (modes.length > 1 || usableCoins > 0) && (
            <section className="acc-card" aria-labelledby="payment-title">
              <h2 id="payment-title">Payment</h2>
              {modes.length > 1 && (
                <ChoiceList
                  name="mode"
                  label="How do you want to pay?"
                  value={quote.payMode}
                  onChange={change(setMode)}
                  options={modes.map(({ id, label }) => ({ value: id, title: label }))}
                />
              )}
              {usableCoins > 0 && (
                <label className="book-check">
                  <input
                    type="checkbox"
                    checked={useCoins}
                    onChange={(event) => setUseCoins(event.target.checked)}
                  />
                  <span>
                    Use my TQ Coins (you have {formatNumber(wallet.balance)}, worth{' '}
                    {money(wallet.balance)})
                  </span>
                </label>
              )}
            </section>
          )}
        </fieldset>

        <aside className="book-side">
          <div className="acc-card">
            <h2>Price Details</h2>
            {quote?.totals?.total > 0 && (
              <StayPrice quote={quote} isUpdating={isUpdating} coins={coins} />
            )}
            {quote && (
              <CouponBox
                coupons={coupon ? [{ code: coupon }] : []}
                disabled={isUpdating || isSubmitting}
                onAdd={async (code) => {
                  const { errors } = await bookingApi.getStayPrice({
                    ...request,
                    coupon: code,
                  });
                  if (errors?.coupon) throw new Error(errors.coupon);
                  setCoupon(code);
                }}
                onRemove={async () => setCoupon('')}
              />
            )}
            {!quote && !quoteError && (
              <p className="page-loading">Getting the price...</p>
            )}
            {quote?.ok && !method && !isUpdating && (
              <p className="acc-msg error" role="alert">
                This rate must be paid online, and online payment is not available now.
                Please choose another room type or call{' '}
                <a href={PHONES[0].href}>{PHONES[0].label}</a>.
              </p>
            )}
            {[quoteError?.message, ...problems, error].filter(Boolean).map((text) => (
              <p key={text} className="acc-msg error" role="alert">
                {text}
              </p>
            ))}
            {quote?.cancellationPolicy?.text && (
              <p className="stay-policy">
                <strong>Cancellation:</strong> {quote.cancellationPolicy.text}
              </p>
            )}
            <button
              type="submit"
              className="btn btn-primary book-submit"
              disabled={!canBook || isSubmitting}
            >
              {isSubmitting && 'Please wait...'}
              {!isSubmitting &&
                (method === 'razorpay' ? 'Continue to Payment' : 'Confirm Booking')}
            </button>
          </div>
        </aside>
      </form>
    </main>
  );
}
