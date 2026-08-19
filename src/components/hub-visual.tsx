const SOURCES = [
  { label: "Doctor", x: 50, y: 12 },
  { label: "Lab", x: 14, y: 50 },
  { label: "Health Clinic", x: 86, y: 50 },
  { label: "Imaging Center", x: 50, y: 88 },
] as const;

export function HubVisual() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 sm:px-8">
      <div className="relative aspect-[1.45/1] w-full">
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          {SOURCES.map((source) => (
            <line
              key={source.label}
              x1={source.x}
              y1={source.y}
              x2="50"
              y2="50"
              stroke="currentColor"
              strokeDasharray="1.6 1.8"
              strokeWidth="0.35"
              className="text-ink/25"
            />
          ))}
        </svg>

        {SOURCES.map((source) => (
          <div
            key={source.label}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-line bg-white px-3 py-1.5 text-xs text-ink shadow-[0_6px_20px_rgba(24,24,22,0.05)] sm:px-4 sm:py-2 sm:text-sm"
            style={{ left: `${source.x}%`, top: `${source.y}%` }}
          >
            {source.label}
          </div>
        ))}

        <div className="orb absolute left-1/2 top-1/2 z-20 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full sm:h-36 sm:w-36">
          <span className="font-serif text-lg text-ink sm:text-xl">Metrica</span>
          <span className="mt-0.5 text-[10px] text-ink-muted sm:text-xs">
            Your record
          </span>
        </div>
      </div>
    </div>
  );
}
