const DAY = 86_400_000;

/** Canonical UTC calendar dates only; Date.parse alone normalizes impossible days. */
export function currentDay(date: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const time = Date.parse(`${date}T00:00:00Z`);
  return Number.isFinite(time) &&
    new Date(time).toISOString().slice(0, 10) === date
    ? time / DAY
    : null;
}

export function currentDateLabel(day: number): string {
  return new Date(day * DAY).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function currentMonth(day: number): string {
  return new Date(day * DAY).toLocaleDateString('en-US', {
    month: 'short',
    timeZone: 'UTC',
  });
}
