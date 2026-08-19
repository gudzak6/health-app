import type { HealthRecord } from "./types";

export function uniqueProviders(records: HealthRecord[]) {
  return [...new Set(records.map((record) => record.provider))];
}

export function getRecordSummary(records: HealthRecord[]) {
  const sorted = [...records].sort((a, b) =>
    b.dateOfService.localeCompare(a.dateOfService),
  );
  const lastVisit = sorted.find(
    (record) =>
      record.recordType === "Doctor Visit" ||
      record.recordType === "Health Assessment",
  );
  const lastLabs = sorted.find((record) => record.recordType === "Bloodwork");

  return {
    count: records.length,
    providerCount: uniqueProviders(records).length,
    lastVisit,
    lastLabs,
  };
}
