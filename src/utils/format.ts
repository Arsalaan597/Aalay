export function formatPrice(priceInr: number): string {
  if (priceInr >= 10_000_000) {
    const crores = Number((priceInr / 10_000_000).toFixed(2));
    return `₹${crores} Cr`;
  }
  const lakhs = Number((priceInr / 100_000).toFixed(2));
  return `₹${lakhs} L`;
}

export function formatPricePerSqFt(priceInr: number, carpetArea: number): string {
  const perSqFt = Math.round(priceInr / carpetArea);
  return `₹${perSqFt.toLocaleString('en-IN')} / sq ft`;
}

export function formatArea(carpetArea: number): string {
  return `${carpetArea.toLocaleString('en-IN')} sq ft`;
}
