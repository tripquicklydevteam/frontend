import { usePage } from '@/hooks/usePage';
import { useReferral } from '../api/accountQueries';
import AccountHead from '../components/AccountHead';
import CopyButton from '../components/CopyButton';
import LoadState from '../components/LoadState';
import ShareList from '../components/ShareList';

const STEPS = [
  [
    'Share your link or code',
    'Send it to friends and family on WhatsApp, Facebook, Telegram or email.',
  ],
  [
    'Your friend books',
    'They log in with your referral code and make their first booking.',
  ],
  [
    'You both get TQ Coins',
    'Coins are added to both wallets after that booking. Use them on your next Holiday Package or Hotel booking.',
  ],
];

export default function ReferPage() {
  usePage({
    bodyClass: 'inner-page account-page refer-page',
    title: 'Refer a Friend | Trip Quickly',
    description: 'Share your Trip Quickly referral code and earn TQ Coins.',
  });
  const query = useReferral();

  return (
    <>
      <AccountHead title="Refer a Friend">
        Invite friends to Trip Quickly. When they book their first trip with your code,
        you both get TQ Coins.
      </AccountHead>

      <LoadState query={query}>
        {(referral) =>
          referral.active && referral.code ? (
            <ReferDetails referral={referral} />
          ) : (
            <div className="trips-empty">
              <h3>No referral offer right now</h3>
              <p>Please check again later.</p>
            </div>
          )
        }
      </LoadState>
    </>
  );
}

function ReferDetails({ referral }) {
  const { code, youGet, friendGets, terms } = referral;
  // RootLayout opens the login popup with the code filled in
  const link = `${window.location.origin}/?ref=${code}`;

  return (
    <>
      <section className="refer-hero">
        <div>
          <h2>Share your code, earn TQ Coins</h2>
          <p>
            You get <strong>{youGet}</strong> and your friend gets{' '}
            <strong>{friendGets}</strong> in TQ Coins after your friend&apos;s first
            booking with your code. 1 TQ Coin = ₹1.
          </p>
        </div>
        <img src="/images/refer-icon.png" alt="" />
      </section>

      <section className="acc-card" aria-labelledby="code-title">
        <h2 id="code-title">Your Referral Code</h2>
        <p className="acc-card-sub">
          Your friend can type this code in the login pop-up (tick &ldquo;I have a
          referral code&rdquo;).
        </p>
        <div className="refer-code-box">
          <div className="refer-code" role="group" aria-label="Referral code">
            <span className="sr-only">{[...code].join(' ')}</span>
            {[...code].map((char, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={char === '-' ? 'dash' : undefined}
              >
                {char}
              </span>
            ))}
          </div>
          <CopyButton text={code} name="Referral code" className="btn-outline">
            Copy Code
          </CopyButton>
        </div>

        <h3 className="share-title">Your Referral Link</h3>
        <div className="refer-link">
          <label htmlFor="refer-link" className="sr-only">
            Referral link
          </label>
          <input
            type="text"
            id="refer-link"
            value={link}
            readOnly
            onFocus={(event) => event.target.select()}
          />
          <CopyButton text={link} name="Referral link" className="btn-primary">
            Copy Link
          </CopyButton>
        </div>

        <h3 className="share-title">Share via</h3>
        <ShareList code={code} link={link} friendGets={friendGets} />
      </section>

      <section className="acc-card" aria-labelledby="how-title">
        <h2 id="how-title">How it works</h2>
        <p className="acc-card-sub">Three simple steps.</p>
        <ol className="steps-list">
          {STEPS.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="refer-terms">
          {terms} Trip Quickly may change or end the referral offer at any time.
        </p>
      </section>
    </>
  );
}
