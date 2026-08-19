"use client";

import { useEffect } from "react";
import { useRecords } from "@/lib/records-context";

export function Toast() {
  const { toast, dismissToast } = useRecords();

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(dismissToast, 3500);
    return () => window.clearTimeout(timer);
  }, [toast, dismissToast]);

  if (!toast) return null;

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4"
    >
      <p className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink shadow-[0_8px_30px_rgba(24,24,22,0.08)]">
        {toast}
      </p>
    </div>
  );
}
