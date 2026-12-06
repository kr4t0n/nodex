import type { ReactNode } from 'react';

export function CurrentChartFrame({
  name,
  title,
  unit,
  status,
  className = '',
  children,
}: {
  name: string;
  title: string;
  unit?: string;
  status?: string | null;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      data-nx-chart={name}
      className={`min-w-0 bg-[var(--nx-paper)] [padding:var(--nx-space-cardPadding)] [font-family:var(--nx-font-ui)] text-[var(--nx-ink)] ${className}`}
    >
      <header className="flex flex-wrap items-baseline justify-between gap-[var(--nx-space-captionGap)]">
        <h3 className="m-0 [font-family:var(--nx-font-heading)] text-[length:var(--nx-type-cardTitle-size)] font-[number:var(--nx-type-cardTitle-weight)] tracking-[var(--nx-type-cardTitle-tracking)] [overflow-wrap:anywhere]">
          {title}
        </h3>
        {unit && (
          <span className="text-[length:var(--nx-type-caption-size)] [overflow-wrap:anywhere] text-[var(--nx-muted)]">
            {unit}
          </span>
        )}
      </header>
      {status ? (
        <p
          role="status"
          className="my-[var(--nx-space-cardBodyGap)] text-[length:var(--nx-type-body-size)] text-[var(--nx-muted)]"
        >
          {status}
        </p>
      ) : (
        children
      )}
    </section>
  );
}

export function CurrentTooltip({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="max-w-[240px] rounded-[var(--nx-radius-tooltip)] border-[length:var(--nx-stroke-hairline)] border-[var(--nx-fieldBorder)] bg-[var(--nx-surfaceFill)] [padding:var(--nx-space-tooltipPadding)] [font-family:var(--nx-font-ui)] text-[length:var(--nx-type-tooltip-size)] [line-height:var(--nx-type-tooltip-lineHeight)] [overflow-wrap:anywhere] text-[var(--nx-ink)]"
    >
      {children}
    </div>
  );
}

export const currentChartFocus =
  '[&_[tabindex]:focus-visible]:[outline:var(--nx-stroke-emphasis)_solid_var(--nx-ink)] [&_[tabindex]:focus-visible]:outline-offset-2';
