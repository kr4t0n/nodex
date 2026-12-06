'use client';

import { useId } from 'react';
import {
  Bar,
  BarChart,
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

export interface CurrentCapacityDatum {
  id: string;
  label: string;
  /** Nonnegative amount. Null and nonfinite values are unavailable. */
  used: number | null;
  /** Positive capacity. Zero, null and nonfinite totals are unavailable. */
  total: number | null;
}
export interface CurrentCapacityProps {
  data: readonly CurrentCapacityDatum[];
  title: string;
  unit?: string;
  className?: string;
}
interface Row extends CurrentCapacityDatum {
  percent: number | null;
  plotted: number;
}

function CapacityMark({
  props,
  track = false,
}: {
  props: unknown;
  track?: boolean;
}) {
  const { x, y, width, height, payload } = props as {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    payload?: Row;
  };
  if (
    !payload ||
    x === undefined ||
    y === undefined ||
    width === undefined ||
    height === undefined
  )
    return <g />;
  return (
    <rect
      data-current-capacity={track ? undefined : payload.id}
      data-current-track={track ? payload.id : undefined}
      data-current-percent={payload.percent ?? 'missing'}
      x={x}
      y={y}
      width={width}
      height={height}
      fill={track ? 'var(--nx-plotTrack)' : 'var(--nx-valueFill)'}
      // SVG clamps rx and ry independently; an unlimited rx makes an ellipse.
      style={{
        rx: `min(var(--nx-radius-bar), ${height / 2}px)`,
        ry: `min(var(--nx-radius-bar), ${height / 2}px)`,
      }}
    />
  );
}

// Derived percentages omit binary division noise; inspection keeps the supplied amounts.
const percentFormat = new Intl.NumberFormat('en-US', {
  maximumSignificantDigits: 15,
});

export function CurrentCapacity({
  data,
  title,
  unit,
  className,
}: CurrentCapacityProps) {
  const id = useId();
  const invalid =
    data.some(
      (d) =>
        !d.id.trim() ||
        !d.label.trim() ||
        (Number.isFinite(d.used) && d.used! < 0) ||
        (Number.isFinite(d.total) && d.total! < 0),
    ) || new Set(data.map((d) => d.id)).size !== data.length;
  const rows: Row[] = data.map((d) => {
    const raw =
      d.used !== null &&
      d.total !== null &&
      Number.isFinite(d.used) &&
      Number.isFinite(d.total) &&
      d.total > 0
        ? (d.used / d.total) * 100
        : null;
    const percent = raw !== null && Number.isFinite(raw) ? raw : null;
    return {
      ...d,
      percent,
      plotted: percent === null ? 0 : Math.min(100, percent),
    };
  });
  return (
    <CurrentChartFrame
      name="current-capacity"
      title={title}
      unit={unit}
      className={className}
      status={
        invalid ? 'Invalid capacities' : !rows.length ? 'No capacities' : null
      }
    >
      <div className="mt-[var(--nx-space-cardBodyGap)] flex flex-col gap-[var(--nx-space-cardBodyGap)]">
        {rows.map((row) => (
          <div key={row.id} data-current-row={row.id}>
            <div className="mb-[var(--nx-space-fieldGap)] flex flex-wrap items-baseline justify-between gap-x-[var(--nx-space-captionGap)] gap-y-[var(--nx-space-fieldGap)] text-[length:var(--nx-type-caption-size)]">
              <span className="min-w-0 [overflow-wrap:anywhere] text-[var(--nx-muted)]">
                {row.label}
              </span>
              <span className="[font-family:var(--nx-font-mono)] [overflow-wrap:anywhere] text-[var(--nx-ink)]">
                {row.percent === null
                  ? 'Unavailable'
                  : `${percentFormat.format(row.percent)}%${row.percent > 100 ? ' · Over capacity' : ''}`}
              </span>
            </div>
            <div className="h-[24px]">
              <ResponsiveContainer
                width="100%"
                height="100%"
                initialDimension={{ width: 612, height: 24 }}
              >
                <BarChart
                  data={[row]}
                  layout="vertical"
                  accessibilityLayer
                  title={`${row.label}: ${row.percent === null ? 'Unavailable' : `${percentFormat.format(row.percent)}%`}`}
                  desc="Filled track shows capacity used. Values over 100 percent retain their exact reading; the full track marks capacity."
                  className={currentChartFocus}
                  margin={{ top: 0, bottom: 0, left: 0, right: 0 }}
                >
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    hide
                    allowDataOverflow
                  />
                  <YAxis type="category" dataKey="id" hide />
                  <Tooltip
                    isAnimationActive={false}
                    cursor={false}
                    content={({ active }) =>
                      active ? (
                        <CurrentTooltip>
                          {row.percent === null
                            ? 'Unavailable'
                            : `${row.used!.toLocaleString('en-US', { maximumSignificantDigits: 21 })} / ${row.total!.toLocaleString('en-US', { maximumSignificantDigits: 21 })}${unit ? ` ${unit}` : ''}`}
                        </CurrentTooltip>
                      ) : null
                    }
                  />
                  <Bar
                    id={`${id}-${row.id}`}
                    dataKey="plotted"
                    barSize={6}
                    isAnimationActive={false}
                    background={(props: unknown) => (
                      <CapacityMark props={props} track />
                    )}
                    shape={(props: unknown) => <CapacityMark props={props} />}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>
    </CurrentChartFrame>
  );
}
