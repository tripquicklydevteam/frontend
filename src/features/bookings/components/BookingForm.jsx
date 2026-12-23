import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import PolicyDialog from '@/components/detail/PolicyDialog';
import { ROUTES } from '@/constants/routes';
import { useWallet } from '@/features/account';
import { API_ENDPOINTS } from '@/services/api/apiEndpoints';
import { useAuthStore } from '@/store/authStore';
import { formatDate } from '@/utils/date';
import { money } from '@/utils/formatCurrency';
import { formatNumber, plural } from '@/utils/number';
import { bookingApi } from '../api/bookingApi';
import { useCart } from '../api/bookingQueries';
import { useFinishBooking } from '../hooks/useFinishBooking';
import { bookingSchema } from '../schemas/bookingSchema';
import { getPersonLimits, getUsableCoins, toCheckout } from '../utils/booking';
import ChoiceList from './ChoiceList';
import ContactCard from './ContactCard';
import CouponBox from './CouponBox';
import PriceSummary from './PriceSummary';
import TripCard from './TripCard';

function firstSelection(item, travelDate) {
  const { min, max } = getPersonLimits(item, travelDate);
  const variants = item.pricing.variants ?? [];
  const variant = (variants.find((one) => one.default) ?? variants[0])?.key;
  return {
    type: 'group-package',
    id: item.id,
    travelDate,
    quantity: Math.min(max, Math.max(min, 2)),
    ...(variant && { variant }),
  };
}

export default function BookingForm({ item, dates, settings, profile }) {
  const finish = useFinishBooking();
  const phone = useAuthStore((state) => state.user?.phone);
  const { data: wallet } = useWallet();

  const [selection, setSelection] = useState(() => firstSelection(item, dates[0]));
  const [chosenMethod, setMethod] = useState(null);
  const [payInFull, setPayInFull] = useState(false);
  const [useCoins, setUseCoins] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [error, setError] = useState('');
  const { cart, error: cartError, isUpdating, getToken, ...coupon } = useCart(selection);

  const travellerCount = settings.requireTravellerNames ? selection.quantity : 0;
  const form = useForm({
    resolver: (values, ...rest) =>
      zodResolver(bookingSchema)(
        // only the travellers that are on the screen
        { ...values, travellers: (values.travellers ?? []).slice(0, travellerCount) },
        ...rest,
      ),
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
      travellers: [],
      note: '',
      terms: false,
    },
  });
  const { isSubmitting, errors } = form.formState;

  const methods = cart?.paymentMethods ?? [];
  const method = methods.some(({ id }) => id === chosenMethod)
    ? chosenMethod
    : methods[0]?.id;
  const plan = cart?.paymentPlan;
  const usableCoins = getUsableCoins(wallet, cart?.totals.total);
  const coins = useCoins ? usableCoins : 0;
  const problems = [...(cart?.errors ?? []), ...(cart?.items[0]?.errors ?? [])].map(
    (problem) => problem.message ?? String(problem),
  );
  const canBook = Boolean(cart && method) && problems.length === 0 && !isUpdating;

  const change = (changes) => {
    setError('');
    setSelection((old) => ({ ...old, ...changes }));
  };

  const book = async (values) => {
    setError('');
    if (settings.termsUrl && !values.terms) {
      form.setError('terms', { message: 'Please accept the terms.' });
      return;
    }
    let result;
    try {
      result = await bookingApi.checkout(
        getToken(),
        toCheckout({
          form: values,
          phone,
          method,
          payInFull: payInFull || !(plan?.length > 1),
          coins,
          hasTerms: Boolean(settings.termsUrl),
        }),
      );
    } catch (problem) {
      setError(problem.message);
      return;
    }

    const { order, payment } = result;
    await finish({
      payment,
      verifyUrl: API_ENDPOINTS.store.verify,
      extra: { orderKey: order.key },
      summary: {
        number: order.number,
        rows: [
          ['Package', item.title],
          ['Travel date', formatDate(selection.travelDate)],
          ['Travellers', plural(selection.quantity, 'person', 'persons')],
        ],
        total: order.totals.total,
        dueNow: order.payments?.dueNow ?? 0,
      },
    });
  };

  return (
    <main className="book-wrap">
      <div className="account-head">
        <p className="account-crumb">
          <Link to={ROUTES.package(item.slug)}>{item.title}</Link> / Booking
        </p>
        <h1>Book Your Trip</h1>
      </div>
      <form className="book-form" noValidate onSubmit={form.handleSubmit(book)}>
        {/* the booking can't be changed any more while it is being sent */}
        <fieldset className="book-main" disabled={isSubmitting}>
          <TripCard item={item} dates={dates} selection={selection} onChange={change} />
          <ContactCard form={form} phone={phone} travellerCount={travellerCount} />
          {cart && (
            <section className="acc-card" aria-labelledby="payment-title">
              <h2 id="payment-title">Payment</h2>
              {plan?.length > 1 && (
                <ChoiceList
                  name="plan"
                  label="How much do you want to pay?"
                  value={payInFull}
                  onChange={setPayInFull}
                  options={[
                    {
                      value: false,
                      title: `Pay in ${plan.length} parts`,
                      text: `First part: ${money(plan[0].amount)}`,
                    },
                    {
                      value: true,
                      title: 'Pay full amount',
                      text: money(cart.totals.total),
                    },
                  ]}
                />
              )}
              {methods.length > 0 && (
                <ChoiceList
                  name="method"
                  label="Payment method"
                  value={method}
                  onChange={setMethod}
                  options={methods.map(({ id, title }) => ({ value: id, title }))}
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
            {cart && (
              <>
                <PriceSummary
                  cart={cart}
                  isUpdating={isUpdating}
                  coins={coins}
                  payInFull={payInFull}
                />
                <CouponBox
                  coupons={cart.coupons}
                  disabled={isUpdating || isSubmitting}
                  onAdd={coupon.addCoupon}
                  onRemove={coupon.removeCoupon}
                />
              </>
            )}
            {!cart && !cartError && <p className="page-loading">Getting the price...</p>}
            {cart && methods.length === 0 && (
              <p className="acc-msg error" role="alert">
                Online booking is not available now. Please call us.
              </p>
            )}
            {[cartError?.message, ...problems, error].filter(Boolean).map((text) => (
              <p key={text} className="acc-msg error" role="alert">
                {text}
              </p>
            ))}
            {settings.termsUrl && (
              <>
                <label className="book-check">
                  <input type="checkbox" {...form.register('terms')} />
                  <span>
                    I accept the{' '}
                    <a href={settings.termsUrl} target="_blank" rel="noopener noreferrer">
                      terms and conditions
                    </a>
                  </span>
                </label>
                <p className="field-error" role="alert">
                  {errors.terms?.message}
                </p>
              </>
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
            <button
              type="button"
              className="book-policy"
              onClick={() => setShowPolicy(true)}
            >
              View payment &amp; cancellation policy
            </button>
          </div>
        </aside>
      </form>
      {showPolicy && <PolicyDialog onClose={() => setShowPolicy(false)} />}
    </main>
  );
}
