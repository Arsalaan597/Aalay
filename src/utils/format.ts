import type { AreaBasis, AreaUnit } from '../data/listings';

export function formatPrice(priceInr: number): string {
  if (priceInr >= 10_000_000) {
    const crores = Number((priceInr / 10_000_000).toFixed(2));
    return `₹${crores} Cr`;
  }
  const lakhs = Number((priceInr / 100_000).toFixed(2));
  return `₹${lakhs} L`;
}

export function formatArea(
  value: number,
  unit: AreaUnit,
  basis: AreaBasis,
): string {
  const formattedValue = value.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  });

  if (unit === 'sq ft') {
    const basisLabel =
      basis === 'carpet'
        ? 'carpet'
        : basis === 'built-up'
          ? 'built-up'
          : 'plot';
    return `${formattedValue} sq ft (${basisLabel})`;
  }

  return `${formattedValue} ${unit}`;
}
