import { useState } from 'react';
import Icon from '@/components/ui/Icon/Icon';
import { formatDateTime } from '@/utils/date';
import { formatNumber } from '@/utils/number';

const FILTERS = [
  ['all', 'All'],
  ['credit', 'Credit'],
  ['debit', 'Debit'],
];

export default function CoinHistory({ history }) {
  const [filter, setFilter] = useState('all');
  const shown = history.filter(({ type }) => filter === 'all' || type === filter);

  return (
    <section className="acc-card" aria-labelledby="history-title">
      <div className="history-head">
        <h2 id="history-title">
          <Icon name="history" />
          Coin History
        </h2>
        <div className="history-filter" role="group" aria-label="Show">
          {FILTERS.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul className="history-list" aria-live="polite">
        {shown.length === 0 && (
          <li className="history-empty">
            No {filter === 'all' ? '' : filter} entries yet.
          </li>
        )}
        {shown.map(({ id, type, title, detail, coins, date }) => {
          const credit = type === 'credit';
          return (
            <li key={id} className={credit ? 'is-credit' : 'is-debit'}>
              <span className="history-icon">
                <Icon name={credit ? 'in' : 'out'} />
              </span>
              <div className="history-text">
                <strong>{title}</strong>
                <small>{detail}</small>
              </div>
              <div className="history-amt">
                <strong>
                  <span className="sr-only">{credit ? 'Credit ' : 'Debit '}</span>
                  {credit ? '+' : '-'}
                  {formatNumber(coins)}
                </strong>
                <small>{formatDateTime(date)}</small>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
