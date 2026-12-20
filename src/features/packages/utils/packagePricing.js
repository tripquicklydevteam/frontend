export function calculateSalePrice({ originalPrice, discountPercentage }) {
  const price = Number(originalPrice);
  const discount = Number(discountPercentage);

  if (
    !Number.isFinite(price) ||
    !Number.isFinite(discount) ||
    price < 0 ||
    discount < 0 ||
    discount > 100
  ) {
    throw new Error('Invalid pricing information');
  }

  return Math.round(price - (price * discount) / 100);
}
