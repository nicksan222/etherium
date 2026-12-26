import type { Money } from './money';

/** Shows cents, and further decimals only when a price has them: nothing shown is rounded. */
export function formatMoney({ amountMicros }: Money): string {
  const micros = BigInt(amountMicros);
  const digits = String(micros < 0n ? -micros : micros).padStart(7, '0');
  const whole = digits.slice(0, -6).replaceAll(/\B(?=(?:\d{3})+$)/g, '.');
  const decimals = digits.slice(-6).replace(/0{1,4}$/, '');

  return `${micros < 0n ? '-' : ''}${whole},${decimals} €`;
}

/** Writes a `YYYY-MM-DD` date the Italian way. */
export function formatDate(date: string): string {
  return date.split('-').toReversed().join('/');
}
