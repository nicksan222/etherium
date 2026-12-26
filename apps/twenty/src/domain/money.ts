export type Money = { amountMicros: string; currencyCode: 'EUR' };

const microsPerCent = 10_000n;

function micros({ amountMicros }: Money): bigint {
  if (!/^-?\d+$/.test(amountMicros))
    throw new Error(`amountMicros must be a whole number, not "${amountMicros}".`);

  return BigInt(amountMicros);
}

/** Reads a decimal as thousandths, so no amount ever goes through a floating point number. */
function thousandths(value: string): bigint {
  const [, sign, whole = '', decimals = ''] = /^(-?)(\d+)(?:\.(\d{1,3}))?$/.exec(value) ?? [];

  if (!whole) throw new Error(`Write "${value}" as a number with at most three decimals.`);

  return BigInt(`${sign}${whole}${decimals.padEnd(3, '0')}`);
}

/** Divides and rounds to the cent, half away from zero. */
function toCents(numerator: bigint, denominator: bigint): string {
  const divisor = denominator * microsPerCent;
  const half = numerator < 0n ? -divisor / 2n : divisor / 2n;

  return String(((numerator + half) / divisor) * microsPerCent);
}

export function addMoney(a: Money, b: Money): Money {
  if (a.currencyCode !== b.currencyCode)
    throw new Error(`Cannot add ${a.currencyCode} and ${b.currencyCode}.`);

  return { ...a, amountMicros: String(micros(a) + micros(b)) };
}

/** Multiplies by a quantity with at most three decimals and rounds to the cent. */
export function multiplyMoney(value: Money, quantity: string): Money {
  return { ...value, amountMicros: toCents(micros(value) * thousandths(quantity), 1000n) };
}

/** Takes a percentage with at most three decimals and rounds to the cent. */
export function percentOf(value: Money, percent: string): Money {
  return { ...value, amountMicros: toCents(micros(value) * thousandths(percent), 100_000n) };
}
