import { CurrentArea } from './component';

const data = Array.from({ length: 120 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
  value:
    i >= 58 && i <= 61
      ? null
      : Math.round(18 + i / 6 + 8 * Math.sin(i / 5) + (i % 9)),
}));

export function Example() {
  return <CurrentArea data={data} title="Daily observations" unit="readings" />;
}
