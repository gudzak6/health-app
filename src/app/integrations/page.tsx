"use client";

import { AppShell } from "@/components/app-shell";
import { providerInitials } from "@/lib/format";
import { useRecords } from "@/lib/records-context";
import { AVAILABLE_SOURCES } from "@/lib/types";

export default function IntegrationsPage() {
  const { providers } = useRecords();

  return (
    <AppShell>
      <main className="mx-auto w-full max-w-3xl px-6 py-10 sm:py-12">
        <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Integrations
        </h1>
        <p className="mt-3 max-w-md text-base leading-7 text-ink-muted">
          Every place you’ve received care, connected to the record you own.
        </p>

        <section className="mt-10">
          <h2 className="text-xs font-medium tracking-[0.18em] text-ink-muted uppercase">
            Connected
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {providers.map((provider) => (
              <li
                key={provider}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-xs font-medium text-emerald-800">
                  {providerInitials(provider)}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{provider}</p>
                  <p className="text-xs text-emerald-700">Connected</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xs font-medium tracking-[0.18em] text-ink-muted uppercase">
            Available
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {AVAILABLE_SOURCES.map((source) => (
              <li
                key={source}
                className="flex items-center gap-3 rounded-2xl border border-dashed border-line bg-white/60 px-4 py-4 opacity-70"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper text-xs font-medium text-ink-muted">
                  {providerInitials(source)}
                </span>
                <div>
                  <p className="text-sm text-ink">{source}</p>
                  <p className="text-xs text-ink-muted">Coming in a later version</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </AppShell>
  );
}
