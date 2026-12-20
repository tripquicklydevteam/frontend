import { useId, useState } from 'react';
import clsx from 'clsx';
import './Accordion.css';

// items: [{ question, answer }]. One answer is open at a time.
export default function Accordion({ items }) {
  const id = useId();
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-container">
      {items.map(({ question, answer }, i) => {
        const isOpen = i === open;
        return (
          <div className="faq-item" key={question}>
            <h3>
              <button
                type="button"
                className={clsx('faq-question', isOpen && 'active')}
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {question}
              </button>
            </h3>
            <div className={clsx('faq-collapse', isOpen && 'open')}>
              <div className="faq-answer" id={`${id}-${i}`} inert={!isOpen}>
                <p>{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
