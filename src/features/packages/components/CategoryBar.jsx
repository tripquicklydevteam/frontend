import { useRef, useState } from 'react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { packagesIn } from '@/constants/routes';
import { useDismiss } from '@/hooks/useDismiss';

const CATEGORIES = [
  ['budget', 'Budget Weekend Tour', '/images/icon-budget-tour-ip.png'],
  ['honeymoon', 'Honeymoon', '/images/icon-honeymoon-ip.png'],
  ['group', 'Group Tour', '/images/icon-group-tour-ip.png'],
  ['international', 'International Tour', '/images/icon-int-tour-ip.png'],
];

export default function CategoryBar() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false); // phones: "More Category" dropdown
  useDismiss(ref, open, () => setOpen(false));

  return (
    <section className="tour-category" ref={ref}>
      <button
        type="button"
        className="category-toggle"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        More Category
      </button>
      <ul className={clsx(open && 'open')}>
        {CATEGORIES.map(([key, label, icon]) => (
          <li key={key}>
            <Link to={packagesIn(key)} onClick={() => setOpen(false)}>
              <img src={icon} alt="" />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
