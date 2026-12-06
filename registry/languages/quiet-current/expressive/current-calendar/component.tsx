'use client';

import { useId, useLayoutEffect, useMemo, useRef, type RefObject } from 'react';
import {
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  useXAxisScale,
  useYAxisScale,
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

export interface CurrentCalendarDatum {
  /** Unique UTC YYYY-MM-DD. Input order is immaterial; the full span is at most 366 days. */
  date: string;
  /** Nonnegative measurement. Null, omitted dates and nonfinite values are unavailable. */
  value: number | null;
}
export interface CurrentCalendarProps {
  data: readonly CurrentCalendarDatum[];
  /** Three finite, positive, strictly increasing inclusive upper bounds for the first three active buckets. */
  thresholds: readonly [number, number, number];
  title: string;
  unit?: string;
  className?: string;
}
interface Cell {
  day: number;
  x: number;
  y: number;
  value: number | null;
  bucket: number;
}
const paints = [
  'var(--nx-heatZero)',
  'var(--nx-heatLow)',
  'var(--nx-heatMiddle)',
  'var(--nx-heatStrong)',
  'var(--nx-heatHigh)',
];

function CalendarTooltip({
  active,
  cell,
  unit,
  regionRef,
  keyboardRef,
}: {
  active?: boolean;
  cell?: Cell;
  unit?: string;
  regionRef: RefObject<HTMLDivElement | null>;
  keyboardRef: RefObject<boolean>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const region = regionRef.current;
    if (!active || !cell || !region) return;
    const reveal = () => {
      // Keyboard inspection owns horizontal scrolling only while the chart has focus.
      // Pointer inspection must not move the cell out from under the pointer.
      if (
        !keyboardRef.current ||
        !region.contains(document.activeElement) ||
        document.activeElement?.getAttribute('role') !== 'application'
      )
        return;
      const mark = region
        .querySelector(`[data-current-day="${cell.day}"]`)
        ?.getBoundingClientRect();
      const tooltip = ref.current?.getBoundingClientRect();
      const bounds = region.getBoundingClientRect();
      if (!mark || !tooltip || !bounds.width) return;
      const left = Math.min(mark.left, tooltip.left),
        right = Math.max(mark.right, tooltip.right);
      const delta =
        right > bounds.right
          ? right - bounds.right
          : left < bounds.left
            ? left - bounds.left
            : 0;
      // Gallery thumbnails scale the whole specimen; scrollLeft remains in native CSS pixels.
      region.scrollLeft += delta / (bounds.width / region.clientWidth);
    };
    reveal();
    const frame = requestAnimationFrame(reveal);
    const observer = new ResizeObserver(reveal);
    observer.observe(region);
    if (ref.current) observer.observe(ref.current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [active, cell, regionRef, keyboardRef]);
  return active && cell ? (
    <div ref={ref}>
      <CurrentTooltip>
        <div>{currentDateLabel(cell.day)}</div>
        <div>
          {cell.value === null
            ? 'Unavailable'
            : `${cell.value.toLocaleString('en-US', { maximumSignificantDigits: 21 })}${unit ? ` ${unit}` : ''}`}
        </div>
      </CurrentTooltip>
    </div>
  ) : null;
}

function CalendarCell({ props }: { props: unknown }) {
  const xs = useXAxisScale(),
    ys = useYAxisScale();
  const { payload } = props as { payload?: Cell };
  if (!payload || !xs || !ys) return <g />;
  const left = xs(payload.x - 0.5),
    right = xs(payload.x + 0.5),
    top = ys(payload.y - 0.5),
    bottom = ys(payload.y + 0.5);
  if (
    left === undefined ||
    right === undefined ||
    top === undefined ||
    bottom === undefined
  )
    return <g />;
  const x = Math.min(left, right),
    y = Math.min(top, bottom),
    width = Math.abs(right - left),
    height = Math.abs(bottom - top);
  return (
    <g
      data-current-day={payload.day}
      data-current-value={payload.value ?? 'missing'}
      data-current-bucket={payload.bucket}
    >
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={
          payload.value === null ? 'var(--nx-paper)' : paints[payload.bucket]
        }
        stroke={payload.value === null ? 'var(--nx-fieldBorder)' : 'none'}
        strokeWidth="var(--nx-stroke-hairline)"
        style={{
          x: `calc(${x}px + var(--nx-space-heatGap) / 2)`,
          y: `calc(${y}px + var(--nx-space-heatGap) / 2)`,
          width: `calc(${width}px - var(--nx-space-heatGap))`,
          height: `calc(${height}px - var(--nx-space-heatGap))`,
          rx: 'var(--nx-radius-heatCell)',
          ry: 'var(--nx-radius-heatCell)',
        }}
      />
      {payload.value === null && (
        <line
          x1={x + 4}
          y1={y + height - 4}
          x2={x + width - 4}
          y2={y + 4}
          stroke="var(--nx-ink)"
          strokeWidth="var(--nx-stroke-hairline)"
        />
      )}
    </g>
  );
}

export function CurrentCalendar({
  data,
  thresholds,
  title,
  unit,
  className,
}: CurrentCalendarProps) {
  const id = useId();
  const regionRef = useRef<HTMLDivElement>(null);
  const keyboardRef = useRef(true);
  const { cells, weeks, months, invalid } = useMemo(() => {
    const dates = data.map((d) => ({
      day: currentDay(d.date),
      value: d.value,
    }));
    const invalid =
      thresholds.length !== 3 ||
      thresholds.some(
        (n, i) =>
          !Number.isFinite(n) || n <= 0 || (i > 0 && n <= thresholds[i - 1]!),
      ) ||
      dates.some(
        (d) =>
          d.day === null ||
          (d.value !== null && Number.isFinite(d.value) && d.value < 0),
      ) ||
      new Set(dates.map((d) => d.day)).size !== dates.length;
    const sorted = dates
      .filter((d): d is { day: number; value: number | null } => d.day !== null)
      .sort((a, b) => a.day - b.day);
    const first = sorted[0]?.day ?? 0,
      last = sorted.at(-1)?.day ?? first;
    const leading = (((first + 4) % 7) + 7) % 7;
    const weeks = Math.ceil((leading + last - first + 1) / 7);
    const cells: Cell[] = [],
      months: { x: number; label: string }[] = [];
    if (invalid || last - first > 365 || !data.length)
      return {
        cells,
        weeks: 1,
        months,
        invalid: invalid || last - first > 365,
      };
    const values = new Map(sorted.map((d) => [d.day, d.value]));
    for (let day = first; day <= last; day++) {
      const raw = values.get(day),
        value = typeof raw === 'number' && Number.isFinite(raw) ? raw : null;
      const x = Math.floor((leading + day - first) / 7),
        y = (leading + day - first) % 7;
      const bucket =
        value === null || value === 0
          ? 0
          : value <= thresholds[0]
            ? 1
            : value <= thresholds[1]
              ? 2
              : value <= thresholds[2]
                ? 3
                : 4;
      cells.push({ day, x, y, value, bucket });
      if (day === first || currentMonth(day) !== currentMonth(day - 1)) {
        if (!months.length || x - months.at(-1)!.x >= 4)
          months.push({ x, label: currentMonth(day) });
      }
    }
    return { cells, weeks, months, invalid: false };
  }, [data, thresholds]);
  const labels = [
    '0',
    `≤ ${thresholds[0]}`,
    `≤ ${thresholds[1]}`,
    `≤ ${thresholds[2]}`,
    `> ${thresholds[2]}`,
  ];
  return (
    <CurrentChartFrame
      name="current-calendar"
      title={title}
      unit={unit}
      className={className}
      status={
        invalid
          ? 'Invalid observations'
          : !data.length
            ? 'No observations'
            : null
      }
    >
      <div
        ref={regionRef}
        onFocusCapture={(event) => {
          if (event.target.getAttribute('role') === 'application')
            keyboardRef.current = true;
        }}
        onPointerMoveCapture={() => {
          keyboardRef.current = false;
        }}
        onKeyDownCapture={(event) => {
          if (
            event.target instanceof Element &&
            event.target.getAttribute('role') === 'application' &&
            (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
          ) {
            keyboardRef.current = true;
            event.preventDefault();
          }
        }}
        className="mt-[var(--nx-space-cardBodyGap)] overflow-x-auto"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The named overflow region needs a native keyboard scrolling target.
        tabIndex={0}
        role="region"
        aria-label={`${title} calendar`}
      >
        <div
          className="relative pt-[30px]"
          style={{
            width: `min(100%, ${weeks * 24 + 36}px)`,
            minWidth: weeks * 10 + 36,
          }}
        >
          {/* CSS reserves seven square rows plus the axes before hydration or measurement. */}
          <div style={{ marginLeft: 36, aspectRatio: `${weeks} / 7` }}>
            <ResponsiveContainer
              width="100%"
              height="100%"
              style={{ position: 'absolute', inset: 0 }}
            >
              <ScatterChart
                accessibilityLayer
                title={title}
                desc="Sunday through Saturday, one column per week. Zero is grey; a slash means unavailable. Use left and right arrow keys to inspect dates."
                className={currentChartFocus}
                margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
              >
                <XAxis
                  type="number"
                  dataKey="x"
                  domain={[-0.5, weeks - 0.5]}
                  ticks={months.map((m) => m.x)}
                  tickFormatter={(x: number) =>
                    months.find((m) => m.x === x)?.label ?? ''
                  }
                  orientation="top"
                  height={30}
                  interval={0}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: 'var(--nx-faint)',
                    fontSize: 'var(--nx-type-axis-size)',
                  }}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  domain={[-0.5, 6.5]}
                  reversed
                  ticks={[1, 3, 5]}
                  tickFormatter={(y: number) =>
                    ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][y] ?? ''
                  }
                  width={36}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: 'var(--nx-faint)',
                    fontSize: 'var(--nx-type-axis-size)',
                  }}
                />
                <Tooltip
                  isAnimationActive={false}
                  cursor={false}
                  content={({ active, payload }) => (
                    <CalendarTooltip
                      active={active}
                      cell={payload?.[0]?.payload as Cell | undefined}
                      unit={unit}
                      regionRef={regionRef}
                      keyboardRef={keyboardRef}
                    />
                  )}
                />
                <Scatter
                  id={id}
                  data={cells}
                  isAnimationActive={false}
                  shape={(props: unknown) => <CalendarCell props={props} />}
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div
        aria-label="Activity scale"
        className="mt-[var(--nx-space-captionGap)] flex flex-wrap gap-x-[var(--nx-space-captionGap)] gap-y-[var(--nx-space-fieldGap)] text-[length:var(--nx-type-legend-size)] text-[var(--nx-muted)]"
      >
        {labels.map((label, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-[var(--nx-space-fieldGap)]"
          >
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-[var(--nx-radius-heatCell)] border-[length:var(--nx-stroke-hairline)] border-transparent"
              style={{ background: paints[i] }}
            />
            {label}
          </span>
        ))}
        <span>/ Unavailable</span>
      </div>
    </CurrentChartFrame>
  );
}
