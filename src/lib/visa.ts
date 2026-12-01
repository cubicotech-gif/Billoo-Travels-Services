import { VISA_RESEARCH } from "@/lib/visaData";

// ─── VISAJET BY BILLOO ───
// Online visa service. Government fees, visa types and checklists come from
// official sources (src/lib/visaData.ts, with links). Every field can be
// overridden — or new countries added — from Admin → VisaJet, which stores its
// edits in the `visa_countries` table (migration 014). Where a government fee
// couldn't be confirmed the site shows "on quote" instead of guessing.

export const VISA_BRAND = {
  name: "VisaJet",
  by: "by Billoo",
  full: "VisaJet by Billoo",
  path: "/visa",
  tagline: "Your visa, sorted — fast.",
};

export type VisaKind = "eVisa" | "Embassy visa" | "ETA" | "On arrival";

export const KIND_INFO: Record<VisaKind, { label: string; short: string; tone: string }> = {
  eVisa: {
    label: "eVisa",
    short: "Applied online, approval arrives by email. No passport submission.",
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  ETA: {
    label: "ETA",
    short: "Electronic travel authorisation linked to your passport.",
    tone: "bg-teal-50 text-teal-700 border-teal-200",
  },
  "On arrival": {
    label: "On arrival",
    short: "Issued at the airport — we prepare everything you must carry.",
    tone: "bg-sky-50 text-sky-700 border-sky-200",
  },
  "Embassy visa": {
    label: "Embassy visa",
    short: "Submitted at the embassy / visa centre, often with biometrics or interview.",
    tone: "bg-amber-50 text-amber-700 border-amber-200",
  },
};

export const REGIONS = [
  "Middle East",
  "Europe",
  "Americas",
  "East Asia",
  "Southeast Asia",
  "South & Central Asia",
  "Africa & Oceania",
] as const;
export type Region = (typeof REGIONS)[number];

// Billoo's service fee, charged on top of the government fee for every visa.
export const SERVICE_FEE_USD = 44;

export interface VisaFee {
  amount: number;
  /** ISO 4217 code of the currency the government charges in */
  currency: string;
}

export interface VisaType {
  name: string;
  /** one line on who it is for */
  purpose: string;
  validity?: string;
  stay?: string;
  entries?: string;
  /** official government fee — null when it couldn't be confirmed (shown as "on quote") */
  fee: VisaFee | null;
  /** extra charges (biometrics, visa-centre fee), child rates, or why the fee is unknown */
  feeNote?: string;
  processing?: string;
}

export interface VisaCountry {
  slug: string;
  name: string;
  /** flagcdn.com code (ISO 3166 alpha-2, or "eu") */
  flag: string;
  region: Region;
  kind: VisaKind;
  popular: boolean;
  active: boolean;
  sort: number;
  /** typical end-to-end time, e.g. "3–5 working days" */
  processing: string;
  serviceFeeUsd: number;
  urgent: boolean;
  /** extra USD for urgent handling — null = quoted */
  urgentFeeUsd: number | null;
  types: VisaType[];
  /** full document checklist for Pakistani applicants (empty = generic list) */
  documents: string[];
  notes: string[];
  /** official pages the fees and rules were taken from */
  sources: string[];
  /** when the fees were last checked against official sources */
  checkedOn?: string;
  image?: string | null;
}

// ─── GENERIC DOCUMENT LISTS (used only when a country has no researched list) ───
const BASE_DOCS = [
  "Passport valid for at least 6 months, with 2 blank pages",
  "CNIC copy (front and back)",
  "Recent passport-size photo with white background",
];
const EMBASSY_DOCS = [
  "Bank statement for the last 6 months, with maintenance letter",
  "Tax returns / NTN certificate",
  "Employment letter and salary slips, or business registration documents",
  "Flight reservation and hotel booking",
  "Cover letter explaining the purpose of travel",
];
const EVISA_DOCS = ["Clear scan of passport bio page", "Return flight reservation", "Hotel booking or host's address"];
const POLIO = "Polio vaccination certificate (required for international travel from Pakistan)";

export function documentsFor(c: VisaCountry): string[] {
  const list = c.documents.length ? [...c.documents] : [...BASE_DOCS, ...(c.kind === "Embassy visa" ? EMBASSY_DOCS : EVISA_DOCS)];
  if (!list.some((d) => /polio/i.test(d))) list.push(POLIO);
  return Array.from(new Set(list));
}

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
  { slug: "qatar", name: "Qatar", flag: "qa", region: "Middle East", kind: "eVisa", processing: "5–7 working days" },
  { slug: "oman", name: "Oman", flag: "om", region: "Middle East", kind: "eVisa", processing: "3–5 working days" },
  { slug: "bahrain", name: "Bahrain", flag: "bh", region: "Middle East", kind: "eVisa", processing: "5–7 working days" },
  { slug: "jordan", name: "Jordan", flag: "jo", region: "Middle East", kind: "Embassy visa", processing: "10–15 working days" },
  { slug: "egypt", name: "Egypt", flag: "eg", region: "Africa & Oceania", kind: "Embassy visa", processing: "10–15 working days" },
  // Europe
  { slug: "uk", name: "United Kingdom", flag: "gb", region: "Europe", kind: "Embassy visa", popular: true, processing: "3–4 weeks" },
  { slug: "schengen", name: "Schengen (Europe)", flag: "eu", region: "Europe", kind: "Embassy visa", popular: true, processing: "2–4 weeks" },
  { slug: "france", name: "France", flag: "fr", region: "Europe", kind: "Embassy visa", processing: "2–4 weeks" },
  { slug: "italy", name: "Italy", flag: "it", region: "Europe", kind: "Embassy visa", processing: "2–4 weeks" },
  { slug: "spain", name: "Spain", flag: "es", region: "Europe", kind: "Embassy visa", processing: "2–4 weeks" },
  { slug: "germany", name: "Germany", flag: "de", region: "Europe", kind: "Embassy visa", processing: "3–6 weeks" },
  { slug: "switzerland", name: "Switzerland", flag: "ch", region: "Europe", kind: "Embassy visa", processing: "2–4 weeks" },
  { slug: "netherlands", name: "Netherlands", flag: "nl", region: "Europe", kind: "Embassy visa", processing: "2–4 weeks" },
  { slug: "greece", name: "Greece", flag: "gr", region: "Europe", kind: "Embassy visa", processing: "2–4 weeks" },
  { slug: "ireland", name: "Ireland", flag: "ie", region: "Europe", kind: "Embassy visa", processing: "4–8 weeks" },
  { slug: "turkey", name: "Turkey", flag: "tr", region: "Europe", kind: "Embassy visa", popular: true, processing: "2–3 weeks" },
  { slug: "georgia", name: "Georgia", flag: "ge", region: "Europe", kind: "eVisa", processing: "5–10 working days" },
  { slug: "azerbaijan", name: "Azerbaijan", flag: "az", region: "Europe", kind: "eVisa", popular: true, processing: "3–5 working days" },
  // Americas
  { slug: "usa", name: "United States", flag: "us", region: "Americas", kind: "Embassy visa", popular: true, processing: "Depends on interview date" },
  { slug: "canada", name: "Canada", flag: "ca", region: "Americas", kind: "Embassy visa", popular: true, processing: "4–12 weeks" },
  { slug: "mexico", name: "Mexico", flag: "mx", region: "Americas", kind: "Embassy visa", processing: "2–4 weeks" },
  { slug: "brazil", name: "Brazil", flag: "br", region: "Americas", kind: "Embassy visa", processing: "2–4 weeks" },
  // East Asia
  { slug: "china", name: "China", flag: "cn", region: "East Asia", kind: "Embassy visa", popular: true, processing: "5–10 working days" },
  { slug: "japan", name: "Japan", flag: "jp", region: "East Asia", kind: "Embassy visa", popular: true, processing: "7–10 working days" },
  { slug: "south-korea", name: "South Korea", flag: "kr", region: "East Asia", kind: "Embassy visa", processing: "2–3 weeks" },
  { slug: "hong-kong", name: "Hong Kong", flag: "hk", region: "East Asia", kind: "Embassy visa", processing: "4–6 weeks" },
  // Southeast Asia
  { slug: "malaysia", name: "Malaysia", flag: "my", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "3–5 working days" },
  { slug: "thailand", name: "Thailand", flag: "th", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "7–10 working days" },
  { slug: "singapore", name: "Singapore", flag: "sg", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "5–7 working days" },
  { slug: "indonesia", name: "Indonesia (Bali)", flag: "id", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "5–7 working days" },
  { slug: "vietnam", name: "Vietnam", flag: "vn", region: "Southeast Asia", kind: "eVisa", processing: "5–7 working days" },
  { slug: "cambodia", name: "Cambodia", flag: "kh", region: "Southeast Asia", kind: "eVisa", processing: "3–5 working days" },
  { slug: "philippines", name: "Philippines", flag: "ph", region: "Southeast Asia", kind: "Embassy visa", processing: "2–3 weeks" },
  // South & Central Asia
  { slug: "sri-lanka", name: "Sri Lanka", flag: "lk", region: "South & Central Asia", kind: "ETA", popular: true, processing: "2–4 working days" },
  { slug: "maldives", name: "Maldives", flag: "mv", region: "South & Central Asia", kind: "On arrival", popular: true, processing: "Pre-arrival form, 1–2 days" },
  { slug: "uzbekistan", name: "Uzbekistan", flag: "uz", region: "South & Central Asia", kind: "eVisa", processing: "3–5 working days" },
  { slug: "kazakhstan", name: "Kazakhstan", flag: "kz", region: "South & Central Asia", kind: "eVisa", processing: "5–7 working days" },
  { slug: "kyrgyzstan", name: "Kyrgyzstan", flag: "kg", region: "South & Central Asia", kind: "eVisa", processing: "5–7 working days" },
  // Africa & Oceania
  { slug: "australia", name: "Australia", flag: "au", region: "Africa & Oceania", kind: "eVisa", popular: true, processing: "3–6 weeks" },
  { slug: "new-zealand", name: "New Zealand", flag: "nz", region: "Africa & Oceania", kind: "eVisa", processing: "3–6 weeks" },
  { slug: "south-africa", name: "South Africa", flag: "za", region: "Africa & Oceania", kind: "Embassy visa", processing: "2–4 weeks" },
  { slug: "kenya", name: "Kenya", flag: "ke", region: "Africa & Oceania", kind: "ETA", processing: "3–5 working days" },
  { slug: "tanzania", name: "Tanzania", flag: "tz", region: "Africa & Oceania", kind: "eVisa", processing: "7–10 working days" },
  { slug: "morocco", name: "Morocco", flag: "ma", region: "Africa & Oceania", kind: "Embassy visa", processing: "2–3 weeks" },
];

const GENERIC_TYPE: VisaType = { name: "Tourist visa", purpose: "Holidays, sightseeing and short leisure trips", fee: null };

export const VISA_SEED_DEFAULTS: Omit<VisaCountry, "slug" | "name"> = {
  flag: "un",
  region: "Middle East",
  kind: "Embassy visa",
  popular: false,
  active: true,
  sort: 1000,
  processing: "",
  serviceFeeUsd: SERVICE_FEE_USD,
  urgent: true,
  urgentFeeUsd: null,
  types: [GENERIC_TYPE],
  documents: [],
  notes: [],
  sources: [],
  image: null,
};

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
          processing: r.processing || m.processing,
          types: r.types.length ? r.types : [GENERIC_TYPE],
          documents: r.documents,
          notes: r.notes,
          sources: r.sources,
          checkedOn: r.checkedOn,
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

// ─── MONEY ───
/** Units of each currency per 1 USD. Live rates replace these at runtime (see visaServer). */
export type Rates = Record<string, number>;
export const FALLBACK_RATES: Rates = {
  USD: 1, PKR: 276.76, AED: 3.6725, SAR: 3.75, QAR: 3.64, OMR: 0.3845, BHD: 0.376, JOD: 0.709, EGP: 54.41,
  GBP: 0.7667, EUR: 0.9183, CHF: 0.8413, CAD: 1.4276, MXN: 19.69, BRL: 5.558, CNY: 6.668, JPY: 159.6,
  KRW: 1327.6, HKD: 7.832, TRY: 50.84, GEL: 2.59, AZN: 1.701, MYR: 4.125, THB: 33.91, SGD: 1.291,
  IDR: 18373, VND: 25850, KHR: 4066, PHP: 63.77, LKR: 332.9, MVR: 15.44, UZS: 11972, KZT: 456.3,
  KGS: 87.46, MAD: 10.08, AUD: 1.512, NZD: 1.842, ZAR: 17.39, KES: 130.2, TZS: 2684,
};

export function toUsd(fee: VisaFee, rates: Rates): number | null {
  const r = rates[fee.currency.toUpperCase()];
  return r ? fee.amount / r : null;
}

export function money(amount: number, currency: string) {
  const digits = amount % 1 === 0 || amount >= 1000 ? 0 : 2;
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString("en-US")}`;
  }
}

export function usd(n: number) {
  return `USD ${Math.round(n).toLocaleString("en-US")}`;
}

export function pkr(n: number) {
  return `PKR ${(Math.round(n / 100) * 100).toLocaleString("en-PK")}`;
}

/** Government fee + service fee (+ urgent) in USD, or null when the government fee isn't known. */
export function totalUsd(c: VisaCountry, t: VisaType | undefined, rates: Rates, urgent = false): number | null {
  if (!t?.fee) return null;
  const gov = toUsd(t.fee, rates);
  if (gov === null) return null;
  if (urgent && c.urgentFeeUsd === null) return null;
  return gov + c.serviceFeeUsd + (urgent ? (c.urgentFeeUsd as number) : 0);
}

/** Cheapest all-in USD price across a country's visa types. */
export function fromUsd(c: VisaCountry, rates: Rates): number | null {
  const all = c.types.map((t) => totalUsd(c, t, rates)).filter((n): n is number => n !== null);
  return all.length ? Math.min(...all) : null;
}

export function flagUrl(code: string, width: 40 | 80 | 160 | 320 = 80) {
  return `https://flagcdn.com/w${width}/${code.toLowerCase()}.png`;
}

// ─── LANDING COPY ───
export const VISA_STEPS = [
  {
    title: "Pick your destination",
    text: "Choose the country and visa type. You see the documents you need and the full price — embassy fee and our fee, separately.",
  },
  {
    title: "Send details & documents",
    text: "Fill a short form and upload clear photos or scans from your phone. No queues, no office visit for eVisas.",
  },
  {
    title: "We check, file & follow up",
    text: "A visa expert checks every page before filing, books any appointment, and keeps you posted on WhatsApp until the decision.",
  },
];

export const VISA_COMPARE = {
  diy: [
    "Guessing which documents each embassy wants",
    "One small mistake can mean refusal — and the fee is gone",
    "Hours on confusing government portals",
    "Chasing appointment slots yourself",
    "No one to call when something goes wrong",
  ],
  us: [
    "Exact checklist for your passport and destination",
    "Expert review of every document before filing",
    "We fill the forms and book appointments for you",
    "Urgent handling when your trip is close",
    "A real person on WhatsApp from start to decision",
  ],
};

export const VISA_FAQ = [
  {
    q: "Is VisaJet a government website?",
    a: "No. VisaJet is the online visa service of Billoo Travels Services Pvt Ltd, a licensed travel agency in Karachi since 1969. We prepare, check and file your application with the embassy or official portal. The visa decision is always made by the destination country.",
  },
  {
    q: "What exactly am I paying for?",
    a: `Two separate amounts. The embassy / government fee goes to the destination country, at the official rate. Our flat service fee of USD ${SERVICE_FEE_USD} covers document checking, form filling, appointment booking and support until the decision. Both are shown separately before you apply.`,
  },
  {
    q: "Can you guarantee my visa?",
    a: "No one honestly can — the decision belongs to the embassy. What we do is make sure your file is complete and correct, which removes the most common reasons for refusal.",
  },
  {
    q: "What does urgent processing do?",
    a: "Urgent puts your file at the front of our queue: same-day checking, filing and the earliest appointment we can find. It cannot speed up the embassy's own decision time.",
  },
  {
    q: "Is it safe to upload my passport and documents?",
    a: "Your documents are stored privately, are only visible to our visa team, and are used only for your application.",
  },
  {
    q: "What happens if my visa is refused?",
    a: "Embassy fees are not refundable by any embassy. We review the refusal letter with you for free and advise whether and when to re-apply.",
  },
  {
    q: "I hold a non-Pakistani passport. Can you help?",
    a: "Yes. Choose your passport in the search, send your details, and our team will confirm the right route and price for your nationality.",
  },
];

export const NATIONALITIES = ["Pakistan", "United Kingdom", "United States", "Canada", "UAE resident", "Other"];

export const APPLICATION_STATUSES = ["new", "documents pending", "in review", "submitted", "approved", "refused", "cancelled"] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];
