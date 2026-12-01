import type { VisaKind, VisaType } from "@/lib/visa";

// Researched from official government / embassy sources — see `sources`.
export interface VisaResearch {
  slug: string;
  kind: VisaKind;
  processing: string;
  types: VisaType[];
  documents: string[];
  notes: string[];
  sources: string[];
  checkedOn: string;
}

export const VISA_RESEARCH: VisaResearch[] = [];
