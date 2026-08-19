export const RECORD_TYPES = [
  "Bloodwork",
  "Doctor Visit",
  "Imaging",
  "DEXA",
  "VO2 Test",
  "Health Assessment",
  "Other",
] as const;

export type RecordType = (typeof RECORD_TYPES)[number];

export type HealthRecord = {
  id: string;
  title: string;
  fileName: string;
  provider: string;
  recordType: RecordType;
  dateOfService: string;
  dateAdded: string;
  isDemo?: boolean;
};

export type MetricAccent = "vitals" | "body" | "recovery" | "activity";

export type HealthMetric = {
  id: string;
  label: string;
  category: string;
  value: string;
  unit: string;
  timestamp: string;
  progress: number;
  accent: MetricAccent;
};

export const AVAILABLE_SOURCES = [
  "Doctor",
  "Lab",
  "Health Clinic",
  "Imaging Center",
] as const;
