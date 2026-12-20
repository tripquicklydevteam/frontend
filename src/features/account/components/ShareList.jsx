import Icon from '@/components/ui/Icon/Icon';

// WhatsApp, Facebook, Telegram, Email and the phone's own share sheet
export default function ShareList({ code, link }) {
  const enc = encodeURIComponent;
  const message = `Plan your next trip with Trip Quickly! Sign up with my referral code ${code} and we both get TQ Coins: ${link}`;
  const short = `Sign up on Trip Quickly with my referral code ${code} and we both get TQ Coins.`;

  const items = [
    ['whatsapp', 'WhatsApp', 'whatsapp', `https://wa.me/?text=${enc(message)}`],
    [
      'facebook',
      'Facebook',
      'share-facebook',
      `https://www.facebook.com/sharer/sharer.php?u=${enc(link)}`,
    ],
    [
      'telegram',
      'Telegram',
      'share-telegram',
      `https://t.me/share/url?url=${enc(link)}&text=${enc(short)}`,
    ],
    [
      'email',
      'Email',
      'mail',
      `mailto:?subject=${enc('Join me on Trip Quickly')}&body=${enc(message)}`,
    ],
  ];

  return (
    <ul className="share-list">
      {items.map(([key, label, icon, href]) => (
        <li key={key}>
          <a
            className={`share-${key}`}
            href={href}
            {...(key !== 'email' && { target: '_blank', rel: 'noopener' })}
          >
            <Icon name={icon} className="" />
            {label}
          </a>
        </li>
      ))}
      {navigator.share && (
        <li>
          <button
            type="button"
            className="share-more"
            onClick={() =>
              navigator
                .share({ title: 'Trip Quickly', text: message, url: link })
                .catch(() => {})
            }
          >
            <Icon name="share-more" className="" />
            More
          </button>
        </li>
      )}
    </ul>
  );
}
