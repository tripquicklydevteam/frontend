import clsx from 'clsx';

// Two-thumb slider. value: [low, high]
export default function RangeSlider({
  min,
  max,
  step = 1,
  value: [low, high],
  onChange,
  format,
  labels,
  className,
}) {
  const percent = (number) => ((number - min) / (max - min)) * 100;

  return (
    <>
      <div className={clsx('range-slider', className)}>
        <div className="range-track">
          <span
            className="range-fill"
            style={{ left: `${percent(low)}%`, right: `${100 - percent(high)}%` }}
          />
        </div>
        {/* the thumbs must not cross; the low one goes on top near the end so it can be dragged */}
        <input
          type="range"
          className="range-min"
          style={{ zIndex: low >= max - step ? 3 : 2 }}
          min={min}
          max={max}
          step={step}
          value={low}
          aria-label={labels[0]}
          onChange={(event) =>
            onChange([Math.min(Number(event.target.value), high), high])
          }
        />
        <input
          type="range"
          className="range-max"
          style={{ zIndex: 2 }}
          min={min}
          max={max}
          step={step}
          value={high}
          aria-label={labels[1]}
          onChange={(event) => onChange([low, Math.max(Number(event.target.value), low)])}
        />
      </div>
      <div className="range-value">
        <span className="range-min-text">{format(low)}</span>
        <span className="range-max-text">{format(high)}</span>
      </div>
    </>
  );
}
