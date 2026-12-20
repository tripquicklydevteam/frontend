import { Fragment } from 'react';
import clsx from 'clsx';
import Icon from '@/components/ui/Icon/Icon';

export default function OfficeCard({ office, tagIcon }) {
  const { name, tag, address, phones, email } = office;
  return (
    <li className={clsx('office-card', tag && 'office-main')}>
      {tag && (
        <span className="office-tag">
          <Icon name={tagIcon} />
          {tag}
        </span>
      )}
      <h3>{name}</h3>
      <p className="office-addr">
        <Icon name="pin" />
        <span>
          {address.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </span>
      </p>
      <ul className="office-links">
        {phones.map(({ href, number, person }) => (
          <li key={href}>
            <a href={href}>
              <Icon name="phone" />
              {number} {person && <small>{person}</small>}
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:${email}`}>
            <Icon name="mail" />
            {email}
          </a>
        </li>
      </ul>
    </li>
  );
}
