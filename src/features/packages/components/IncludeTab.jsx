import { getIncludes } from '../utils/packageInfo';

// TODO (API): show the real list when `inclusions` (include / exclude) is filled in the CMS
export default function IncludeTab({ item }) {
  const includes = getIncludes(item);
  return (
    <>
      <p className="tab-note">
        Here is what your package price covers and what it does not. Please ask our travel
        expert for the full list of this tour before you book.
      </p>
      <div className="include-exclude">
        <div className="include-box">
          <h3>Include</h3>
          <ul className="tick-list">
            {includes.map((text) => (
              <li key={text}>{text}</li>
            ))}
            <li>Applicable taxes</li>
          </ul>
        </div>
        <div className="exclude-box">
          <h3>Exclude</h3>
          <ul className="cross-list">
            {!item.flight_ticket_included && <li>Flight ticket charges</li>}
            {!item.train_ticket_included && <li>Train ticket charges</li>}
            <li>Personal expenses like laundry, phone calls &amp; tips</li>
            <li>Travel insurance</li>
            <li>Anything not mentioned under Include</li>
          </ul>
        </div>
      </div>
    </>
  );
}
