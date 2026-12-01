import { VISA_RESEARCH } from "@/lib/visaData";
import { GENERIC_TYPE, VISA_SEED_DEFAULTS, type Region, type VisaCountry, type VisaKind } from "@/lib/visa";

// Server-side catalogue: country list + researched data. Kept out of visa.ts so
// the (large) research file never ships to the browser.

// ─── CATALOGUE ───
interface Meta {
  slug: string;
  name: string;
  flag: string;
  region: Region;
  kind: VisaKind;
  popular?: boolean;
  processing: string;
}

const META: Meta[] = [
  // Middle East
  { slug: "uae", name: "United Arab Emirates", flag: "ae", region: "Middle East", kind: "eVisa", popular: true, processing: "3–5 working days" },
  { slug: "saudi-arabia", name: "Saudi Arabia", flag: "sa", region: "Middle East", kind: "eVisa", popular: true, processing: "3–7 working days" },
  { slug: "qatar", name: "Qatar", flag: "qa", region: "Middle East", kind: "On arrival", processing: "On arrival" },
  { slug: "oman", name: "Oman", flag: "om", region: "Middle East", kind: "eVisa", processing: "3–5 working days" },
  { slug: "bahrain", name: "Bahrain", flag: "bh", region: "Middle East", kind: "eVisa", processing: "5–7 working days" },
  { slug: "jordan", name: "Jordan", flag: "jo", region: "Middle East", kind: "Embassy visa", processing: "10–15 working days" },
  { slug: "egypt", name: "Egypt", flag: "eg", region: "Africa & Oceania", kind: "Embassy visa", processing: "10–15 working days" },
  // Europe
  { slug: "uk", name: "United Kingdom", flag: "gb", region: "Europe", kind: "Embassy visa", popular: true, processing: "About 3 weeks" },
  { slug: "schengen", name: "Schengen (Europe)", flag: "eu", region: "Europe", kind: "Embassy visa", popular: true, processing: "15–45 days" },
  { slug: "france", name: "France", flag: "fr", region: "Europe", kind: "Embassy visa", processing: "15–45 days" },
  { slug: "italy", name: "Italy", flag: "it", region: "Europe", kind: "Embassy visa", processing: "15–45 days" },
  { slug: "spain", name: "Spain", flag: "es", region: "Europe", kind: "Embassy visa", processing: "15–45 days" },
  { slug: "germany", name: "Germany", flag: "de", region: "Europe", kind: "Embassy visa", processing: "15–45 days" },
  { slug: "switzerland", name: "Switzerland", flag: "ch", region: "Europe", kind: "Embassy visa", processing: "15–45 days" },
  { slug: "netherlands", name: "Netherlands", flag: "nl", region: "Europe", kind: "Embassy visa", processing: "15–45 days" },
  { slug: "greece", name: "Greece", flag: "gr", region: "Europe", kind: "Embassy visa", processing: "15–45 days" },
  { slug: "ireland", name: "Ireland", flag: "ie", region: "Europe", kind: "Embassy visa", processing: "4–8 weeks" },
  { slug: "turkey", name: "Turkey", flag: "tr", region: "Europe", kind: "Embassy visa", popular: true, processing: "2–3 weeks" },
  { slug: "georgia", name: "Georgia", flag: "ge", region: "Europe", kind: "eVisa", processing: "5–10 working days" },
  { slug: "azerbaijan", name: "Azerbaijan", flag: "az", region: "Europe", kind: "eVisa", popular: true, processing: "3–5 working days" },
  // Americas
  { slug: "usa", name: "United States", flag: "us", region: "Americas", kind: "Embassy visa", popular: true, processing: "Depends on interview date" },
  { slug: "canada", name: "Canada", flag: "ca", region: "Americas", kind: "Embassy visa", popular: true, processing: "Varies by case" },
  { slug: "mexico", name: "Mexico", flag: "mx", region: "Americas", kind: "Embassy visa", processing: "About 10 working days" },
  { slug: "brazil", name: "Brazil", flag: "br", region: "Americas", kind: "Embassy visa", processing: "2–4 weeks" },
  // East Asia
  { slug: "china", name: "China", flag: "cn", region: "East Asia", kind: "Embassy visa", popular: true, processing: "3–4 working days" },
  { slug: "japan", name: "Japan", flag: "jp", region: "East Asia", kind: "Embassy visa", popular: true, processing: "6+ working days" },
  { slug: "south-korea", name: "South Korea", flag: "kr", region: "East Asia", kind: "Embassy visa", processing: "8+ weeks" },
  { slug: "hong-kong", name: "Hong Kong", flag: "hk", region: "East Asia", kind: "Embassy visa", processing: "About 4 weeks" },
  // Southeast Asia
  { slug: "malaysia", name: "Malaysia", flag: "my", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "3–5 working days" },
  { slug: "thailand", name: "Thailand", flag: "th", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "About 14 working days" },
  { slug: "singapore", name: "Singapore", flag: "sg", region: "Southeast Asia", kind: "Embassy visa", popular: true, processing: "About 3 working days" },
  { slug: "indonesia", name: "Indonesia (Bali)", flag: "id", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "5–7 working days" },
  { slug: "vietnam", name: "Vietnam", flag: "vn", region: "Southeast Asia", kind: "eVisa", processing: "About 3 working days" },
  { slug: "cambodia", name: "Cambodia", flag: "kh", region: "Southeast Asia", kind: "eVisa", processing: "3–5 working days" },
  { slug: "philippines", name: "Philippines", flag: "ph", region: "Southeast Asia", kind: "eVisa", processing: "Varies by case" },
  // South & Central Asia
  { slug: "sri-lanka", name: "Sri Lanka", flag: "lk", region: "South & Central Asia", kind: "ETA", popular: true, processing: "1–3 days" },
  { slug: "maldives", name: "Maldives", flag: "mv", region: "South & Central Asia", kind: "On arrival", popular: true, processing: "Pre-arrival form, 1–2 days" },
  { slug: "uzbekistan", name: "Uzbekistan", flag: "uz", region: "South & Central Asia", kind: "Embassy visa", processing: "Varies by case" },
  { slug: "kazakhstan", name: "Kazakhstan", flag: "kz", region: "South & Central Asia", kind: "Embassy visa", processing: "Varies by case" },
  { slug: "kyrgyzstan", name: "Kyrgyzstan", flag: "kg", region: "South & Central Asia", kind: "eVisa", processing: "5–7 working days" },
  // Africa & Oceania
  { slug: "australia", name: "Australia", flag: "au", region: "Africa & Oceania", kind: "eVisa", popular: true, processing: "Varies by case" },
  { slug: "new-zealand", name: "New Zealand", flag: "nz", region: "Africa & Oceania", kind: "eVisa", processing: "Varies by case" },
  { slug: "south-africa", name: "South Africa", flag: "za", region: "Africa & Oceania", kind: "Embassy visa", processing: "10+ days" },
  { slug: "kenya", name: "Kenya", flag: "ke", region: "Africa & Oceania", kind: "ETA", processing: "3–5 working days" },
  { slug: "tanzania", name: "Tanzania", flag: "tz", region: "Africa & Oceania", kind: "eVisa", processing: "Up to 10 days" },
  { slug: "morocco", name: "Morocco", flag: "ma", region: "Africa & Oceania", kind: "Embassy visa", processing: "2–3 weeks" },
];

const RESEARCH = new Map(VISA_RESEARCH.map((r) => [r.slug, r]));

export const VISA_SEED: VisaCountry[] = META.map((m, i) => {
  const r = RESEARCH.get(m.slug);
  return {
    ...VISA_SEED_DEFAULTS,
    ...m,
    popular: !!m.popular,
    sort: (i + 1) * 10,
    ...(r
      ? {
          kind: r.kind,
          processingNote: r.processing || undefined,
          types: r.types.length ? r.types : [GENERIC_TYPE],
          documents: r.documents,
          notes: r.notes,
          sources: r.sources,
          checkedOn: r.checkedOn,
          routes: r.routes ?? [],
          docGroups: r.docGroups ?? [],
          typeExtras: r.typeExtras ?? {},
        }
      : {}),
  };
});

/** Merge admin overrides (from the database) onto the starting catalogue. */
export function mergeCountries(overrides: { slug: string; data: Partial<VisaCountry> }[]): VisaCountry[] {
  const map = new Map<string, VisaCountry>(VISA_SEED.map((c) => [c.slug, c]));
  for (const o of overrides) {
    const base = map.get(o.slug) ?? (o.data?.name ? ({ ...VISA_SEED_DEFAULTS, name: o.data.name, slug: o.slug } as VisaCountry) : null);
    if (base) map.set(o.slug, { ...base, ...o.data, slug: o.slug });
  }
  return Array.from(map.values()).sort((a, b) => a.sort - b.sort);
}

