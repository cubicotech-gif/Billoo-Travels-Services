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
/** a way in can also be visa-free (e.g. with a valid US/UK/Schengen visa) */
export type RouteKind = VisaKind | "Visa-free";

export const KIND_INFO: Record<RouteKind, { label: string; short: string; tone: string; stamp: string }> = {
  eVisa: {
    stamp: "ok",
    label: "eVisa",
    short: "Applied online, approval arrives by email. No passport submission.",
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  ETA: {
    stamp: "blue",
    label: "ETA",
    short: "Electronic travel authorisation linked to your passport.",
    tone: "bg-teal-50 text-teal-700 border-teal-200",
  },
  "On arrival": {
    stamp: "blue",
    label: "On arrival",
    short: "Issued at the airport — we prepare everything you must carry.",
    tone: "bg-sky-50 text-sky-700 border-sky-200",
  },
  "Embassy visa": {
    stamp: "amber",
    label: "Embassy visa",
    short: "Submitted at the embassy / visa centre, often with biometrics or interview.",
    tone: "bg-amber-50 text-amber-700 border-amber-200",
  },
  "Visa-free": {
    stamp: "ok",
    label: "Visa-free",
    short: "No visa needed if you meet the conditions — just the right documents at the border.",
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
};

// ─── "WHAT'S IN YOUR PASSPORT" ───
// Visas / residence permits that unlock easier routes in many countries.
export const HOLDINGS = {
  US_VISA: "US visa",
  UK_VISA: "UK visa",
  SCHENGEN_VISA: "Schengen visa",
  CANADA_VISA: "Canada visa",
  AUSTRALIA_VISA: "Australia visa",
  NZ_VISA: "New Zealand visa",
  JAPAN_VISA: "Japan visa",
  IRELAND_VISA: "Ireland visa",
  GCC_RESIDENCE: "GCC residence / iqama",
  US_RESIDENCE: "US residence (green card)",
  UK_RESIDENCE: "UK residence permit",
  EU_RESIDENCE: "EU / Schengen residence",
} as const;
export type Holding = keyof typeof HOLDINGS;

export interface DocItem {
  name: string;
  /** the specifics: size, months, attestation, original vs copy… */
  detail?: string;
}
export interface DocGroup {
  group: string;
  items: DocItem[];
}

export interface VisaRoute {
  id: string;
  name: string;
  /** the standard way in — its fees come from the visa types */
  main?: boolean;
  kind: RouteKind;
  summary: string;
  /** route is open if the applicant holds ANY of these (empty = open to all) */
  requiresAny: Holding[];
  conditions: string[];
  fee: VisaFee | null;
  feeNote?: string;
  stay?: string;
  validity?: string;
  processing?: string;
  howToApply?: string;
  documents?: DocItem[];
}

export function routeOpen(r: VisaRoute, held: Holding[]): boolean {
  return r.requiresAny.length === 0 || r.requiresAny.some((h) => held.includes(h));
}

/** Conditional routes that are genuinely easier than the standard one (not just "apply where you live"). */
export function easierRoutesFor(routes: VisaRoute[], held: Holding[]): VisaRoute[] {
  if (!held.length) return [];
  return routes.filter((r) => !r.main && r.kind !== "Embassy visa" && r.requiresAny.length > 0 && r.requiresAny.some((h) => held.includes(h)));
}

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
  /** short typical time for cards, e.g. "3–5 working days" */
  processing: string;
  /** longer explanation of timing from official sources */
  processingNote?: string;
  serviceFeeUsd: number;
  urgent: boolean;
  /** extra USD for urgent handling — null = quoted */
  urgentFeeUsd: number | null;
  types: VisaType[];
  /** ways in for Pakistani passport holders (main route first) */
  routes: VisaRoute[];
  /** detailed, grouped checklist for the main route */
  docGroups: DocGroup[];
  /** extra documents for a specific visa type, keyed by type name */
  typeExtras: Record<string, DocItem[]>;
  /** flat checklist (older data / fallback when docGroups is empty) */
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

/** Grouped checklist for a route + visa type: researched groups, else the flat list. */
export function checklistFor(c: VisaCountry, route: VisaRoute | undefined, typeName: string): DocGroup[] {
  if (route && !route.main && route.documents?.length) {
    return [{ group: `For the ${route.name}`, items: route.documents }];
  }
  const groups: DocGroup[] = c.docGroups.length
    ? c.docGroups.map((g) => ({ group: g.group, items: [...g.items] }))
    : [{ group: "Documents", items: documentsFor(c).map((name) => ({ name })) }];
  const extra = c.typeExtras[typeName];
  if (extra?.length) groups.push({ group: `Only for: ${typeName}`, items: extra });
  if (!groups.some((g) => g.items.some((i) => /polio/i.test(i.name + " " + (i.detail || ""))))) {
    groups[0].items.push({ name: "Polio vaccination certificate", detail: "Required for international travel from Pakistan; issued by NIMS / designated centres." });
  }
  return groups;
}

export const GENERIC_TYPE: VisaType = { name: "Tourist visa", purpose: "Holidays, sightseeing and short leisure trips", fee: null };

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
  routes: [],
  docGroups: [],
  typeExtras: {},
  documents: [],
  notes: [],
  sources: [],
  image: null,
};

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

/** Price of a route: main route uses the visa type, others carry their own fee. Visa-free → null (nothing to buy). */
export function routeTotalUsd(c: VisaCountry, route: VisaRoute | undefined, t: VisaType | undefined, rates: Rates, urgent = false): number | null {
  if (!route || route.main) return totalUsd(c, t, rates, urgent);
  if (route.kind === "Visa-free" || !route.fee) return null;
  const gov = toUsd(route.fee, rates);
  if (gov === null || (urgent && c.urgentFeeUsd === null)) return null;
  return gov + c.serviceFeeUsd + (urgent ? (c.urgentFeeUsd as number) : 0);
}

/** Cheapest all-in USD price across a country's visa types. */
export function fromUsd(c: VisaCountry, rates: Rates): number | null {
  // transit visas are often free — don't let them set the headline "from" price
  const main = c.types.filter((t) => !/transit/i.test(t.name));
  const all = (main.length ? main : c.types).map((t) => totalUsd(c, t, rates)).filter((n): n is number => n !== null);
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
