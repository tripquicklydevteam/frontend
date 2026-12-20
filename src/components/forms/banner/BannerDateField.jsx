import { useRef, useState } from 'react';
import clsx from 'clsx';
import {
  addMonths,
  format,
  getDay,
  getDaysInMonth,
  isSameDay,
  isSameMonth,
  isToday,
  setDate,
  startOfMonth,
} from 'date-fns';
import { parseDate, toISODate } from '@/utils/date';
import BannerDropField from './BannerDropField';

const WEEK = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

/* Date box with our own calendar. value, min: "yyyy-MM-dd"
   range: [checkin, checkout] colours the nights between the two dates */
export default function BannerDateField({
  label,
  value,
  min,
  range,
  dateFormat = 'd MMM yyyy',
  className,
  open,
  onOpenChange,
  onChange,
}) {
  const inputRef = useRef(null);
  return (
    <BannerDropField
      className={clsx('date-field', className)}
      label={label}
      text={format(parseDate(value), dateFormat)}
      popup="dialog"
      open={open}
      onOpenChange={onOpenChange}
      ref={inputRef}
    >
      <div className="drop-panel calendar">
        {open && (
          <Calendar
            value={parseDate(value)}
            min={parseDate(min)}
            range={range?.map(parseDate)}
            onSelect={(date) => {
              inputRef.current.focus();
              onOpenChange(false);
              onChange(toISODate(date));
            }}
          />
        )}
      </div>
    </BannerDropField>
  );
}

function Calendar({ value, min, range, onSelect }) {
  const [month, setMonth] = useState(startOfMonth(value));
  const days = Array.from({ length: getDaysInMonth(month) }, (_, i) =>
    setDate(month, i + 1),
  );

  return (
    <>
      <div className="cal-head">
        <button
          type="button"
          className="cal-prev"
          aria-label="Previous month"
          disabled={isSameMonth(month, min)}
          onClick={() => setMonth(addMonths(month, -1))}
        />
        <strong>{format(month, 'MMMM yyyy')}</strong>
        <button
          type="button"
          className="cal-next"
          aria-label="Next month"
          onClick={() => setMonth(addMonths(month, 1))}
        />
      </div>
      <div className="cal-week">
        {WEEK.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="cal-days">
        {Array.from({ length: getDay(month) }, (_, i) => (
          <span key={`empty-${i}`} />
        ))}
        {days.map((date) => {
          const selected = isSameDay(date, value);
          const inRange = range && !selected && date > range[0] && date < range[1];
          const rangeStart = range && !selected && isSameDay(date, range[0]);
          return (
            <button
              key={date.getDate()}
              type="button"
              className={clsx(
                isToday(date) && 'today',
                selected && 'selected',
                inRange && 'in-range',
                rangeStart && date < min && 'range-start',
              )}
              aria-label={format(date, 'd MMMM yyyy')}
              disabled={date < min}
              onClick={() => onSelect(date)}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </>
  );
}
