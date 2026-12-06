import { CurrentCalendar } from './component';

const data = Array.from({ length: 365 }, (_, i) => ({
  date: new Date(Date.UTC(2025, 0, 1 + i)).toISOString().slice(0, 10),
  value: i % 79 === 0 ? null : i % 11 === 0 ? 0 : (i * 7 + (i % 9)) % 25,
}));

export function Example() {
  return (
    <CurrentCalendar
      data={data}
      thresholds={[5, 12, 18]}
      title="A year in observations"
      unit="readings / day"
    />
  );
}
