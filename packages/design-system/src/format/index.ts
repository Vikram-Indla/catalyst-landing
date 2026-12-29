/** A whole number with its thousands apart, in the figures the product uses in both languages. */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

/** A number of tenths as a decimal: 13 reads 1.3. */
export function formatTenths(value: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(Math.round(value) / 10);
}
