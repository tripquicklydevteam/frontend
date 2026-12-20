export default function DayNight({ item }) {
  if (!item.duration_days) return null;
  return (
    <div className="day-night">
      <span className="days">
        <b>{item.duration_days}</b> Days
      </span>
      <span className="nights">
        <b>{item.duration_nights ?? 0}</b> Nights
      </span>
    </div>
  );
}
