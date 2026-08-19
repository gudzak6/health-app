import type { HealthMetric } from "@/lib/types";

const ACCENT: Record<HealthMetric["accent"], { bar: string; ring: string }> = {
  vitals: { bar: "bg-blue-500", ring: "stroke-blue-500" },
  body: { bar: "bg-violet-500", ring: "stroke-violet-500" },
  recovery: { bar: "bg-teal-500", ring: "stroke-teal-500" },
  activity: { bar: "bg-rose-500", ring: "stroke-rose-500" },
};

export function MetricCard({ metric }: { metric: HealthMetric }) {
  const accent = ACCENT[metric.accent];
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (metric.progress / 100) * circumference;

  return (
    <article className="rounded-2xl border border-line bg-white p-5 shadow-[0_8px_24px_rgba(24,24,22,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-ink-muted uppercase">
            {metric.category}
          </p>
          <h3 className="mt-1 text-sm text-ink">{metric.label}</h3>
        </div>
        <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            className="text-line"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            strokeWidth="3.5"
            strokeLinecap="round"
            className={accent.ring}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 24 24)"
          />
        </svg>
      </div>
      <p className="mt-4 font-serif text-4xl tracking-tight text-ink">
        {metric.value}
        <span className="ml-1.5 font-sans text-sm text-ink-muted">
          {metric.unit}
        </span>
      </p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-paper">
        <div
          className={`h-full rounded-full ${accent.bar}`}
          style={{ width: `${metric.progress}%` }}
        />
      </div>
      <p className="mt-3 text-xs text-ink-muted">{metric.timestamp}</p>
    </article>
  );
}
