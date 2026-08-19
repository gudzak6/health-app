"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: DashboardIcon },
  { href: "/records", label: "Documents", icon: DocumentsIcon },
  { href: "/integrations", label: "Integrations", icon: IntegrationsIcon },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-full">
      <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r border-line bg-white md:flex">
        <Link
          href="/"
          className="px-5 py-5 font-serif text-xl tracking-tight text-ink transition-opacity hover:opacity-70"
        >
          Metrica
        </Link>
        <nav className="flex flex-col gap-1 px-3">
          {NAV.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? "bg-paper text-ink"
                    : "text-ink-muted hover:bg-paper hover:text-ink"
                }`}
              >
                <Icon />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-line bg-white px-4 py-3 md:hidden">
          <Link href="/" className="font-serif text-lg text-ink">
            Metrica
          </Link>
          <nav className="flex gap-1">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 text-xs ${
                    active ? "bg-ink text-white" : "text-ink-muted"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </header>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}

function DashboardIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" />
      <rect x="9" y="1.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" />
      <rect x="1.5" y="9" width="5.5" height="5.5" rx="1.2" stroke="currentColor" />
      <rect x="9" y="9" width="5.5" height="5.5" rx="1.2" stroke="currentColor" />
    </svg>
  );
}

function DocumentsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 2.5h5.2L12.5 6v7.5A1 1 0 0 1 11.5 14.5h-7A1 1 0 0 1 3.5 13.5v-10A1 1 0 0 1 4.5 2.5H4Z"
        stroke="currentColor"
      />
      <path d="M9 2.5V6h3.5" stroke="currentColor" />
    </svg>
  );
}

function IntegrationsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="2.2" stroke="currentColor" />
      <circle cx="3" cy="4" r="1.4" stroke="currentColor" />
      <circle cx="13" cy="4" r="1.4" stroke="currentColor" />
      <circle cx="3" cy="12" r="1.4" stroke="currentColor" />
      <circle cx="13" cy="12" r="1.4" stroke="currentColor" />
      <path d="M4.3 4.9 6.3 6.6M11.7 4.9 9.7 6.6M4.3 11.1 6.3 9.4M11.7 11.1 9.7 9.4" stroke="currentColor" />
    </svg>
  );
}
