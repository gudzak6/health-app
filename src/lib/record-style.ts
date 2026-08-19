import type { RecordType } from "./types";

export const RECORD_TYPE_STYLES: Record<
  RecordType,
  { chip: string; avatar: string }
> = {
  Bloodwork: {
    chip: "bg-blue-50 text-blue-800",
    avatar: "bg-blue-100 text-blue-800",
  },
  "Doctor Visit": {
    chip: "bg-emerald-50 text-emerald-800",
    avatar: "bg-emerald-100 text-emerald-800",
  },
  Imaging: {
    chip: "bg-violet-50 text-violet-800",
    avatar: "bg-violet-100 text-violet-800",
  },
  DEXA: {
    chip: "bg-indigo-50 text-indigo-800",
    avatar: "bg-indigo-100 text-indigo-800",
  },
  "VO2 Test": {
    chip: "bg-orange-50 text-orange-800",
    avatar: "bg-orange-100 text-orange-800",
  },
  "Health Assessment": {
    chip: "bg-teal-50 text-teal-800",
    avatar: "bg-teal-100 text-teal-800",
  },
  Other: {
    chip: "bg-stone-100 text-stone-700",
    avatar: "bg-stone-100 text-stone-700",
  },
};
