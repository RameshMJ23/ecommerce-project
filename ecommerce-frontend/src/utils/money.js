export function formatPrice(priceCents){
  return `$${(Math.abs(priceCents) / 100).toFixed(2)}`;
}