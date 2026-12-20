import { useEffect, useState } from 'react';
import clsx from 'clsx';

/* Photo banner with the search form (package list + hotel list).
   On phones the form is folded behind the summary bar: "Kolkata to Goa  [Edit]". */
export default function SearchBanner({
  title,
  subtitle,
  summary,
  formClassName,
  onSubmit,
  children,
}) {
  const [expanded, setExpanded] = useState(false);
  const [expandDone, setExpandDone] = useState(false);

  // let the dropdowns overflow once the form has finished opening
  useEffect(() => {
    if (!expanded) return undefined;
    const id = setTimeout(() => setExpandDone(true), 400);
    return () => clearTimeout(id);
  }, [expanded]);

  const toggle = () => {
    setExpanded(!expanded);
    setExpandDone(false);
    if (!expanded) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className={clsx('trip-summary', expanded && 'editing')}>
        <strong>
          <span className="summary-route">{summary}</span>
          <span className="summary-editing">Edit Your Search</span>
        </strong>
        <button
          type="button"
          className="summary-edit"
          aria-expanded={expanded}
          aria-controls="banner-search"
          onClick={toggle}
        >
          <span className="edit-label">
            <img src="/images/edit.png" alt="" />
            Edit
          </span>
          <span className="close-label">
            <i className="close-icon" />
            Close
          </span>
        </button>
      </div>

      <section
        className="inner-banner"
        style={{ backgroundImage: 'url(/images/holiday-main-banner.jpg)' }}
      >
        <div className="inner-banner-box">
          <div className="banner-heading">
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
          <form
            className={clsx(
              'banner-search',
              formClassName,
              expanded && 'expanded',
              expandDone && 'expand-done',
            )}
            id="banner-search"
            onSubmit={(event) => {
              event.preventDefault();
              onSubmit();
            }}
          >
            <ul>{children}</ul>
            <button type="submit" className="banner-search-btn">
              Search
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
