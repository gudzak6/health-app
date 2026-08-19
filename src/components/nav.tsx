import Link from "next/link";

export function Nav() {
  return (
    <header className="px-6">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between">
        <Link
          href="/"
          className="font-serif text-xl tracking-tight text-ink transition-opacity hover:opacity-70"
        >
          Metrica
        </Link>
        <Link
          href="/dashboard"
          className="text-sm text-ink-muted transition-colors hover:text-ink"
        >
          My Records
        </Link>
      </div>
    </header>
  );
}
