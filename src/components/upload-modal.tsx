"use client";

import { DragEvent, FormEvent, useEffect, useId, useRef, useState } from "react";
import { RECORD_TYPES, type RecordType } from "@/lib/types";
import { todayIso } from "@/lib/format";
import { useRecords } from "@/lib/records-context";

type UploadModalProps = {
  open: boolean;
  onClose: () => void;
  initialFileName?: string;
};

export function UploadModal({
  open,
  onClose,
  initialFileName = "",
}: UploadModalProps) {
  const { addRecord } = useRecords();
  const titleId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [provider, setProvider] = useState("");
  const [recordType, setRecordType] = useState<RecordType | "">("");
  const [dateOfService, setDateOfService] = useState(todayIso());
  const [error, setError] = useState("");
  const [fileHover, setFileHover] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setFileName("");
      setProvider("");
      setRecordType("");
      setDateOfService(todayIso());
      setError("");
      setFileHover(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (initialFileName) setFileName(initialFileName);
  }, [open, initialFileName]);

  if (!open) return null;

  function applyFile(name: string) {
    setFileName(name);
    setError("");
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setFileHover(false);
    const file = event.dataTransfer.files?.[0];
    if (file) applyFile(file.name);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!fileName || !provider.trim() || !recordType || !dateOfService) {
      setError("Please complete every field to add this record.");
      return;
    }

    addRecord({
      fileName,
      provider: provider.trim(),
      recordType,
      dateOfService,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close upload dialog"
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
          <div>
            <h2 id={titleId} className="font-serif text-2xl text-ink">
              Upload Record
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Add a document to your health history.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-2 py-1 text-sm text-ink-muted transition-colors hover:text-ink"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <span className="mb-1.5 block text-sm text-ink">Select file</span>
            <label
              onDragOver={(event) => {
                event.preventDefault();
                setFileHover(true);
              }}
              onDragLeave={() => setFileHover(false)}
              onDrop={handleDrop}
              className={`flex cursor-pointer flex-col items-center rounded-xl border border-dashed px-4 py-6 text-center transition-colors ${
                fileHover ? "border-ink/40 bg-paper" : "border-line bg-paper"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.heic"
                onChange={(event) =>
                  applyFile(event.target.files?.[0]?.name ?? "")
                }
                className="sr-only"
              />
              <span className="text-sm text-ink">
                {fileName || "Drop a file here, or click to choose"}
              </span>
              <span className="mt-1 text-xs text-ink-muted">
                PDF or image · nothing is uploaded
              </span>
            </label>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-sm text-ink">Provider name</span>
            <input
              type="text"
              value={provider}
              onChange={(event) => setProvider(event.target.value)}
              placeholder="Quest Diagnostics"
              className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none transition-shadow placeholder:text-ink-muted/60 focus:border-ink/30 focus:shadow-[0_0_0_3px_rgba(24,24,22,0.06)]"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm text-ink">Record type</span>
            <select
              value={recordType}
              onChange={(event) =>
                setRecordType(event.target.value as RecordType | "")
              }
              className="w-full appearance-none rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none transition-shadow focus:border-ink/30 focus:shadow-[0_0_0_3px_rgba(24,24,22,0.06)]"
            >
              <option value="">Select a type</option>
              {RECORD_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm text-ink">Date of service</span>
            <input
              type="date"
              value={dateOfService}
              onChange={(event) => setDateOfService(event.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none transition-shadow focus:border-ink/30 focus:shadow-[0_0_0_3px_rgba(24,24,22,0.06)]"
            />
          </label>

          {error ? <p className="text-sm text-red-700">{error}</p> : null}

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-ink-soft"
          >
            Add Record
          </button>
        </form>
      </div>
    </div>
  );
}
