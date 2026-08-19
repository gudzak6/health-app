import Link from "next/link";
import { HubVisual } from "@/components/hub-visual";
import { Nav } from "@/components/nav";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <Nav />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 pb-24 pt-16 sm:pt-20">
        <section className="mx-auto max-w-3xl text-center">
          <p className="mb-6 text-xs font-medium tracking-[0.22em] text-ink-muted uppercase">
            All your health records, in one place, owned by you.
          </p>
          <h1 className="font-serif text-5xl leading-[1.1] tracking-tight text-ink sm:text-6xl">
            Your health records should follow you.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-ink-muted">
            Keep records from doctors, labs, and health clinics together in one
            place you control.
          </p>
          <Link
            href="/dashboard"
            className="mt-10 inline-flex rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-ink-soft"
          >
            View my records
          </Link>
        </section>

        <section className="mt-16 sm:mt-20">
          <HubVisual />
        </section>
      </main>
    </div>
  );
}
