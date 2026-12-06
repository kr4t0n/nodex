import { CurrentCapacity } from './component';

const data = [
  { id: 'north', label: 'North room', used: 42, total: 100 },
  { id: 'east', label: 'East room', used: 68, total: 100 },
  { id: 'west', label: 'West room', used: 96, total: 120 },
  { id: 'south', label: 'South room', used: 35, total: 50 },
];

export function Example() {
  return <CurrentCapacity data={data} title="Room capacity" unit="places" />;
}
