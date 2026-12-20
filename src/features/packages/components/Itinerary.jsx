import { useState } from 'react';
import clsx from 'clsx';
import { htmlToParagraphs } from '@/utils/htmlToText';

// Day-wise plan. Every day is open at first and can be closed.
export default function Itinerary({ days }) {
  const [closed, setClosed] = useState([]);

  if (!days?.length) {
    return (
      <p className="tab-note">The day-wise plan will be added soon. Please call us.</p>
    );
  }

  return (
    <ul className="itinerary-list">
      {days.map(({ day, title, description, meals }, i) => {
        const id = `day-${i + 1}`;
        const isOpen = !closed.includes(i);
        return (
          <li key={id} className={clsx('itinerary-item', isOpen && 'open')}>
            <h3>
              <button
                type="button"
                className="itinerary-head"
                id={`${id}-head`}
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() =>
                  setClosed(isOpen ? [...closed, i] : closed.filter((n) => n !== i))
                }
              >
                <span className="day-no">Day {day ?? i + 1}</span>
                <span className="day-title">{title}</span>
              </button>
            </h3>
            <div
              className="itinerary-body"
              id={id}
              role="region"
              aria-labelledby={`${id}-head`}
            >
              <div className="itinerary-inner">
                {htmlToParagraphs(description).map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {meals && !/^none$/i.test(meals) && (
                  <div className="day-feature">
                    <div className="feature-include">
                      <h4>Meals</h4>
                      <ul>
                        <li>{meals}</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
