import { usePage } from '@/hooks/usePage';
import { useReferral } from '../api/accountQueries';
import AccountHead from '../components/AccountHead';
import CopyButton from '../components/CopyButton';
import ShareList from '../components/ShareList';

const STEPS = [
  [
    'Share your link or code',
    'Send it to friends and family on WhatsApp, Facebook, Telegram or email.',
  ],
  [
    'Your friend joins',
    'They log in with their mobile number and use your referral code.',
  ],
  [
    'You both get TQ Coins',
    'Coins are added to both wallets. Use them on your next Holiday Package or Hotel booking.',
  ],
];

export default function ReferPage() {
  usePage({
    bodyClass: 'inner-page account-page refer-page',
    title: 'Refer a Friend | Trip Quickly',
    description: 'Share your Trip Quickly referral code and earn TQ Coins.',
  });
  const { data } = useReferral();
  const code = data?.code ?? '';
  const reward = data?.reward;
  // RootLayout opens the login popup with the code filled in
  const link = `${window.location.origin}/?ref=${code}`;

  return (
    <>
      <AccountHead title="Refer a Friend">
        Invite friends to Trip Quickly. When they join with your code, you both get TQ
        Coins.
      </AccountHead>

      <section className="refer-hero">
        <div>
          <h2>Share your code, earn TQ Coins</h2>
          <p>
            Your friend gets <strong>{reward} TQ Coins</strong> when they sign up with
            your code, and you get <strong>{reward} TQ Coins</strong> too. 1 TQ Coin = ₹1.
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
              <span key={i} aria-hidden="true">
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
        <ShareList code={code} link={link} />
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
          Referral coins are given once per new user. Trip Quickly may change or end the
          referral offer at any time.
        </p>
      </section>
    </>
  );
}
