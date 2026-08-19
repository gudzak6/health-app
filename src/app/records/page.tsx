"use client";

import { DragEvent, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { RecordDetailModal } from "@/components/record-detail-modal";
import { UploadModal } from "@/components/upload-modal";
import { formatLongDate, providerInitials } from "@/lib/format";
import { RECORD_TYPE_STYLES } from "@/lib/record-style";
import { useRecords } from "@/lib/records-context";
import type { HealthRecord } from "@/lib/types";

export default function RecordsPage() {
  const { records, justAddedId } = useRecords();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [initialFileName, setInitialFileName] = useState("");
  const [selected, setSelected] = useState<HealthRecord | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragCount = useRef(0);

  function takeDroppedFile(event: DragEvent) {
    event.preventDefault();
    dragCount.current = 0;
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    setInitialFileName(file.name);
    setUploadOpen(true);
  }

  function openUpload() {
    setInitialFileName("");
    setUploadOpen(true);
  }

  return (
    <AppShell>
      <main
        className="relative mx-auto w-full max-w-3xl flex-1 px-6 pb-24 pt-10 sm:pt-12"
        onDragEnter={(event) => {
          event.preventDefault();
          dragCount.current += 1;
          setDragging(true);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={() => {
          dragCount.current -= 1;
          if (dragCount.current <= 0) {
            dragCount.current = 0;
            setDragging(false);
          }
        }}
        onDrop={takeDroppedFile}
      >
        {dragging ? (
          <div className="pointer-events-none absolute inset-4 z-10 flex items-center justify-center rounded-3xl border-2 border-dashed border-ink/25 bg-white/80">
            <p className="text-sm text-ink">Drop a file to add it to your record</p>
          </div>
        ) : null}

        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Documents
            </h1>
            <p className="mt-3 max-w-md text-base leading-7 text-ink-muted">
              Your complete health history, regardless of where you received
              care.
            </p>
          </div>
          <button
            type="button"
            onClick={openUpload}
            className="shrink-0 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-ink-soft"
          >
            + Upload Record
          </button>
        </div>

        <ul className="mt-12 space-y-3">
          {records.map((record) => {
            const styles = RECORD_TYPE_STYLES[record.recordType];
            return (
              <li
                key={record.id}
                className={record.id === justAddedId ? "animate-record-in" : undefined}
              >
                <button
                  type="button"
                  onClick={() => setSelected(record)}
                  className={`w-full rounded-2xl border bg-white px-5 py-5 text-left transition-all hover:border-ink/20 hover:shadow-[0_10px_30px_rgba(24,24,22,0.05)] ${
                    record.id === justAddedId
                      ? "border-ink/25 shadow-[0_10px_30px_rgba(24,24,22,0.06)]"
                      : "border-line"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-medium ${styles.avatar}`}
                    >
                      {providerInitials(record.provider)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base font-medium text-ink">
                          {record.title}
                        </p>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${styles.chip}`}
                        >
                          {record.recordType}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-ink-muted">
                        {record.provider}
                        <span className="mx-2 text-line">·</span>
                        {formatLongDate(record.dateOfService)}
                      </p>
                    </div>
                    <span className="mt-2 text-ink-muted" aria-hidden="true">
                      →
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </main>

      <UploadModal
        open={uploadOpen}
        initialFileName={initialFileName}
        onClose={() => {
          setUploadOpen(false);
          setInitialFileName("");
        }}
      />
      <RecordDetailModal record={selected} onClose={() => setSelected(null)} />
    </AppShell>
  );
}
