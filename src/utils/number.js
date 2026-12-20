export const formatNumber = (value) => Number(value).toLocaleString('en-IN');

export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// plural(1, 'Guest') -> "1 Guest", plural(2, 'Guest') -> "2 Guests"
export const plural = (count, one, many = `${one}s`) =>
  `${count} ${count === 1 ? one : many}`;
