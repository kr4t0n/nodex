'use client';

import { useId, useMemo } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CurrentChartFrame,
  CurrentTooltip,
  currentChartFocus,
} from '../../../../_shared/current-chart-frame';
import {
  currentDay,
  currentDateLabel,
  currentMonth,
} from '../../../../_shared/current-date';

export interface CurrentAreaDatum {
  /** Unique UTC YYYY-MM-DD, in increasing order. Omitted days break the curve. */
  date: string;
  /** Nonnegative measurement. Null and nonfinite numbers are unavailable. */
  value: number | null;
}
export interface CurrentAreaProps {
  data: readonly CurrentAreaDatum[];
  title: string;
  unit?: string;
  className?: string;
}
interface Row {
  day: number;
  value: number | null;
}

export function CurrentArea({
  data,
  title,
  unit,
  className,
}: CurrentAreaProps) {
  const id = useId();
  const { rows, invalid } = useMemo(() => {
    const rows: Row[] = [];
    let invalid = false;
    for (const datum of data) {
      const day = currentDay(datum.date);
      const previous = rows.at(-1)?.day;
      if (
        day === null ||
        (previous !== undefined && day <= previous) ||
        (datum.value !== null &&
          Number.isFinite(datum.value) &&
          datum.value < 0)
      ) {
        invalid = true;
        break;
      }
      // One null between observations breaks a missing interval without allocating every day.
      if (previous !== undefined && day > previous + 1)
        rows.push({ day: previous + 1, value: null });
      rows.push({
        day,
        value:
          datum.value !== null && Number.isFinite(datum.value)
            ? datum.value
            : null,
      });
    }
    return { rows, invalid };
  }, [data]);
  const readings = rows.filter((row) => row.value !== null);
  const first = rows[0]?.day ?? 0,
    last = rows.at(-1)?.day ?? 1;
  const max =
    readings.reduce((maximum, row) => Math.max(maximum, row.value!), 0) || 1;
  const status = invalid
    ? 'Invalid observations'
    : !data.length
      ? 'No observations'
      : !readings.length
        ? 'Unavailable'
        : null;
  return (
    <CurrentChartFrame
      name="current-area"
      title={title}
      unit={unit}
      status={status}
      className={className}
    >
      <div className="mt-[var(--nx-space-cardBodyGap)] h-[220px] min-w-0">
        <ResponsiveContainer
          width="100%"
          height="100%"
          initialDimension={{ width: 612, height: 220 }}
        >
          <AreaChart
            data={rows}
            accessibilityLayer
            title={title}
            desc="Daily measurements. Missing days break the curve. Use left and right arrow keys to inspect dates and values."
            margin={{ top: 8, right: 18, bottom: 0, left: 0 }}
            className={currentChartFocus}
          >
            <defs>
              <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--nx-dataAccent)"
                  stopOpacity="var(--nx-chart-areaOpacity)"
                />
                <stop
                  offset="100%"
                  stopColor="var(--nx-dataAccent)"
                  stopOpacity="var(--nx-chart-areaEndOpacity)"
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke="var(--nx-plotGrid)"
              strokeWidth="var(--nx-stroke-hairline)"
            />
            <XAxis
              type="number"
              dataKey="day"
              domain={first === last ? [first - 1, last + 1] : [first, last]}
              ticks={rows
                .filter(
                  (r, i) =>
                    !i ||
                    currentMonth(r.day) !== currentMonth(rows[i - 1]!.day),
                )
                .map((r) => r.day)}
              tickFormatter={currentMonth}
              minTickGap={28}
              height={30}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              tick={{
                fill: 'var(--nx-faint)',
                fontSize: 'var(--nx-type-axis-size)',
              }}
            />
            <YAxis
              domain={[0, max]}
              tickCount={3}
              width={44}
              axisLine={false}
              tickLine={false}
              tickFormatter={(n: number) =>
                new Intl.NumberFormat('en-US', {
                  notation:
                    Math.abs(n) >= 1e15 || (n > 0 && n < 1)
                      ? 'scientific'
                      : 'compact',
                  maximumFractionDigits: 1,
                }).format(n)
              }
              tick={{
                fill: 'var(--nx-faint)',
                fontSize: 'var(--nx-type-axis-size)',
              }}
            />
            <Tooltip
              isAnimationActive={false}
              filterNull={false}
              cursor={{
                stroke: 'var(--nx-fieldBorder)',
                strokeWidth: 'var(--nx-stroke-hairline)',
              }}
              content={({ active, label }) => {
                const row = rows.find((r) => r.day === label);
                return active && row ? (
                  <CurrentTooltip>
                    <div>{currentDateLabel(row.day)}</div>
                    <div>
                      {row.value === null
                        ? 'Unavailable'
                        : `${row.value.toLocaleString('en-US', { maximumSignificantDigits: 21 })}${unit ? ` ${unit}` : ''}`}
                    </div>
                  </CurrentTooltip>
                ) : null;
              }}
            />
            <Area
              dataKey="value"
              type="monotone"
              connectNulls={false}
              isAnimationActive={false}
              stroke="var(--nx-dataLine)"
              strokeWidth="var(--nx-stroke-mark)"
              fill={`url(#${id})`}
              fillOpacity={1}
              activeDot={false}
              dot={(props: unknown) => {
                const { cx, cy, payload, index } = props as {
                  cx?: number;
                  cy?: number;
                  payload?: Row;
                  index?: number;
                };
                return index !== undefined &&
                  (rows[index - 1]?.value ?? null) === null &&
                  (rows[index + 1]?.value ?? null) === null &&
                  payload?.value !== null &&
                  Number.isFinite(cx) &&
                  Number.isFinite(cy) ? (
                  <circle
                    data-current-observation={payload?.day}
                    cx={cx}
                    cy={cy}
                    r={3}
                    fill="var(--nx-dataLine)"
                  />
                ) : (
                  <g />
                );
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </CurrentChartFrame>
  );
}
