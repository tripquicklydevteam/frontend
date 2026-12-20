import { useRef, useState } from 'react';
import clsx from 'clsx';
import { useBodyClass } from '@/hooks/useBodyClass';
import { useDismiss } from '@/hooks/useDismiss';
import { PHONE, useMediaQuery } from '@/hooks/useMediaQuery';

/* Filters on the left, results on the right.
   Tablet: the filters drop down. Phone: they slide in from the left. */
export default function FilterLayout({ className, filters, extra, children }) {
  const panelRef = useRef(null);
  const [open, setOpen] = useState(false);
  const isPhone = useMediaQuery(PHONE);
  useDismiss(panelRef, open && isPhone, () => setOpen(false));
  useBodyClass('no-scroll', open && isPhone);

  return (
    <section className={clsx('tour-list', className, open && 'filter-open')}>
      <button
        type="button"
        className="filter-toggle"
        aria-expanded={open}
        aria-label={open ? 'Close filters' : 'Filters'}
        onClick={() => setOpen(!open)}
      >
        Filters
      </button>
      <aside className={clsx('filter-panel', open && 'open')} ref={panelRef}>
        <div className="filter-box">
          <h3 className="panel-head">Filters</h3>
          {filters}
        </div>
        {extra}
      </aside>
      <div className="tour-result">{children}</div>
    </section>
  );
}
