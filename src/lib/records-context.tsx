"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { HealthMetric, HealthRecord } from "./types";
import { todayIso } from "./format";
import { uniqueProviders } from "./insights";

const SEED_RECORDS: HealthRecord[] = [
  {
    id: "seed-labcorp",
    title: "Labcorp Bloodwork",
    fileName: "labcorp-bloodwork-2025-03-12.pdf",
    provider: "Labcorp",
    recordType: "Bloodwork",
    dateOfService: "2025-03-12",
    dateAdded: "2025-03-14",
    isDemo: true,
  },
  {
    id: "seed-mount-sinai",
    title: "Annual Physical",
    fileName: "mount-sinai-annual-physical-2025-09-03.pdf",
    provider: "Mount Sinai",
    recordType: "Doctor Visit",
    dateOfService: "2025-09-03",
    dateAdded: "2025-09-03",
    isDemo: true,
  },
  {
    id: "seed-extension",
    title: "Preventative Health Assessment",
    fileName: "extension-health-assessment-2026-08-15.pdf",
    provider: "Extension Health",
    recordType: "Health Assessment",
    dateOfService: "2026-08-15",
    dateAdded: "2026-08-15",
    isDemo: true,
  },
];

const SEED_METRICS: HealthMetric[] = [
  {
    id: "glucose",
    label: "Glucose",
    category: "Vitals",
    value: "97",
    unit: "mg/dL",
    timestamp: "From Labcorp · Mar 12, 2025",
    progress: 62,
    accent: "vitals",
  },
  {
    id: "hr",
    label: "Resting HR",
    category: "Vitals",
    value: "58",
    unit: "bpm",
    timestamp: "From Mount Sinai · Sep 3, 2025",
    progress: 74,
    accent: "activity",
  },
  {
    id: "weight",
    label: "Weight",
    category: "Body",
    value: "168",
    unit: "lbs",
    timestamp: "From Extension Health · Aug 15, 2026",
    progress: 68,
    accent: "body",
  },
  {
    id: "sleep",
    label: "Sleep",
    category: "Recovery",
    value: "7.4",
    unit: "h",
    timestamp: "Last night",
    progress: 82,
    accent: "recovery",
  },
];

type NewRecordInput = {
  fileName: string;
  provider: string;
  recordType: HealthRecord["recordType"];
  dateOfService: string;
};

type RecordsContextValue = {
  records: HealthRecord[];
  metrics: HealthMetric[];
  providers: string[];
  addRecord: (input: NewRecordInput) => void;
  toast: string | null;
  dismissToast: () => void;
  justAddedId: string | null;
};

const RecordsContext = createContext<RecordsContextValue | null>(null);

export function RecordsProvider({ children }: { children: React.ReactNode }) {
  const [records, setRecords] = useState<HealthRecord[]>(SEED_RECORDS);
  const [toast, setToast] = useState<string | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const metrics = SEED_METRICS;

  const addRecord = useCallback((input: NewRecordInput) => {
    const id = crypto.randomUUID();
    const next: HealthRecord = {
      id,
      title: `${input.provider} ${input.recordType}`,
      fileName: input.fileName,
      provider: input.provider,
      recordType: input.recordType,
      dateOfService: input.dateOfService,
      dateAdded: todayIso(),
    };

    setRecords((prev) => [next, ...prev]);
    setJustAddedId(id);
    setToast("Record added to your health history.");
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const providers = useMemo(() => uniqueProviders(records), [records]);

  const value = useMemo(
    () => ({
      records,
      metrics,
      providers,
      addRecord,
      toast,
      dismissToast,
      justAddedId,
    }),
    [records, metrics, providers, addRecord, toast, dismissToast, justAddedId],
  );

  return (
    <RecordsContext.Provider value={value}>{children}</RecordsContext.Provider>
  );
}

export function useRecords() {
  const context = useContext(RecordsContext);
  if (!context) {
    throw new Error("useRecords must be used within RecordsProvider");
  }
  return context;
}
