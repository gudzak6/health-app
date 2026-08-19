"use client";

import { useEffect, useId } from "react";
import type { HealthRecord } from "@/lib/types";
import { formatLongDate } from "@/lib/format";

type RecordDetailModalProps = {
  record: HealthRecord | null;
  onClose: () => void;
};

export function RecordDetailModal({ record, onClose }: RecordDetailModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!record) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [record, onClose]);

  if (!record) return null;

  const details = [
    { label: "File name", value: record.fileName },
    { label: "Provider", value: record.provider },
    { label: "Record type", value: record.recordType },
    { label: "Date", value: formatLongDate(record.dateOfService) },
    { label: "Date added", value: formatLongDate(record.dateAdded) },
  ];

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close record details"
        className="absolute inset-0 bg-ink/25"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-[0_24px_80px_rgba(24,24,22,0.16)]"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id={titleId} className="font-serif text-2xl text-ink">
            {record.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-2 py-1 text-sm text-ink-muted transition-colors hover:text-ink"
          >
            Close
          </button>
        </div>

        <dl className="space-y-4">
          {details.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-6 border-b border-line pb-3 last:border-b-0 last:pb-0"
            >
              <dt className="text-sm text-ink-muted">{item.label}</dt>
              <dd className="text-right text-sm text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>

        {record.isDemo ? (
          <button
            type="button"
            className="mt-6 w-full rounded-full border border-line px-5 py-3 text-sm text-ink transition-colors hover:bg-paper"
          >
            View original document
          </button>
        ) : null}
      </div>
    </div>
  );
}
