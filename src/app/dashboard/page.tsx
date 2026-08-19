"use client";

import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { formatLongDate, formatTodayHeader } from "@/lib/format";
import { getRecordSummary } from "@/lib/insights";
import { useRecords } from "@/lib/records-context";

export default function DashboardPage() {
  const { records, metrics } = useRecords();
  const summary = getRecordSummary(records);

  const chips = [
    { label: "Records", value: String(summary.count) },
    {
      label: "Providers",
      value: String(summary.providerCount),
    },
    {
      label: "Last visit",
      value: summary.lastVisit
        ? formatLongDate(summary.lastVisit.dateOfService)
        : "—",
    },
    {
      label: "Last labs",
      value: summary.lastLabs
        ? formatLongDate(summary.lastLabs.dateOfService)
        : "—",
    },
  ];

  return (
    <AppShell>
      <main className="mx-auto w-full max-w-5xl px-6 py-10 sm:py-12">
        <p className="text-sm text-ink-muted">{formatTodayHeader()}</p>
        <h1 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Today’s Health Overview
        </h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-ink-muted">
          Records from different providers, in one place you control.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {chips.map((chip) => (
            <div
              key={chip.label}
              className="rounded-2xl border border-line bg-white px-4 py-4"
            >
              <p className="text-xs text-ink-muted">{chip.label}</p>
              <p className="mt-1 text-sm font-medium text-ink">{chip.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {metrics.map((metric) => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </div>
      </main>
    </AppShell>
  );
}
