// rating: 0 - 5 in half steps. Drawn with CSS only (.star-rating in common.css)
export default function StarRating({ rating, label, className = '' }) {
  const name = String(rating).replace('.', '-');
  return (
    <span
      className={`star-rating star-${name} ${className}`.trim()}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    />
  );
}
