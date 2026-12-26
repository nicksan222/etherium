const millisecondsPerDay = 86_400_000;

/** Moves a `YYYY-MM-DD` date by whole days. It works in UTC, where no day is 23 or 25 hours long. */
export function addDays(date: string, days: number): string {
  const start = /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(date) : Number.NaN;

  if (Number.isNaN(start) || toDate(start) !== date)
    throw new Error(`"${date}" is not a YYYY-MM-DD date.`);

  if (!Number.isInteger(days) || Math.abs(days) > 100_000)
    throw new Error(`${days} is not a usable number of days.`);

  return toDate(start + days * millisecondsPerDay);
}

function toDate(time: number): string {
  return new Date(time).toISOString().slice(0, 10);
}
