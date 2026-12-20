import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { usePage } from '@/hooks/usePage';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatNumber } from '@/utils/number';
import { useWallet } from '../api/accountQueries';
import AccountHead from '../components/AccountHead';
import CoinHistory from '../components/CoinHistory';

const EMPTY_WALLET = { balance: 0, earned: 0, used: 0, history: [] };

const EARN = [
  {
    icon: '/images/refer-icon.png',
    title: 'Refer a Friend',
    text: 'When your friend joins with your referral code, you both get TQ Coins.',
    to: ROUTES.refer,
    link: 'Get your referral code →',
  },
  {
    icon: '/images/my-tour.png',
    title: 'Booking cancellation',
    text: 'If you cancel a booked tour or hotel, the amount you paid is credited to your wallet as TQ Coin.',
    to: ROUTES.trips,
    link: 'Go to My Trips →',
  },
];

export default function CoinPage() {
  usePage({
    bodyClass: 'inner-page account-page coin-page',
    title: 'My TQ Coin | Trip Quickly',
    description: 'Your Trip Quickly wallet: TQ Coin balance and credit / debit history.',
  });
  const { data: wallet = EMPTY_WALLET } = useWallet();

  return (
    <>
      <AccountHead title="My TQ Coin">
        Your Trip Quickly wallet. Use your coins when you book a Holiday Package or Hotel.
      </AccountHead>

      <section className="coin-summary" aria-label="TQ Coin balance">
        <div className="coin-balance">
          <small>Available Balance</small>
          <p className="coin-amount">
            <img src="/images/coin.png" alt="" />
            <span>{formatNumber(wallet.balance)}</span>
          </p>
          <span className="coin-inr">
            Worth <strong>{formatCurrency(wallet.balance)}</strong>
          </span>
        </div>
        <div className="coin-stat earned">
          <small>Total Earned</small>
          <strong>+{formatNumber(wallet.earned)}</strong>
        </div>
        <div className="coin-stat used">
          <small>Total Used</small>
          <strong>-{formatNumber(wallet.used)}</strong>
        </div>
      </section>
      <p className="coin-note">
        <img src="/images/coin.png" alt="" />
        <span>
          <strong>1 TQ Coin = INR 1 (₹1)</strong> in the Trip Quickly environment.
        </span>
      </p>

      <section className="acc-card" aria-labelledby="earn-title">
        <h2 id="earn-title">How to earn TQ Coin</h2>
        <p className="acc-card-sub">Coins are added to your wallet automatically.</p>
        <div className="earn-grid">
          {EARN.map(({ icon, title, text, to, link }) => (
            <div className="earn-item" key={title}>
              <img src={icon} alt="" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link to={to}>{link}</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CoinHistory history={wallet.history} />
    </>
  );
}
