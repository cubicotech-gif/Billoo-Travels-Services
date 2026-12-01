// ─── VISAJET BY BILLOO ───
// Online visa service. The countries below are the starting catalogue; every
// field can be overridden (or new countries added) from Admin → VisaJet, which
// stores its edits in the `visa_countries` table (migration 014). Until a fee
// is filled in there, the site shows "Quote on WhatsApp" instead of a price —
// we never publish a number nobody has checked.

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

export interface VisaType {
  name: string;
  /** one line on who it is for */
  purpose: string;
  validity?: string;
  stay?: string;
  /** embassy / government fee in PKR — null until set in admin */
  govFee: number | null;
  /** Billoo service fee in PKR — null until set in admin */
  serviceFee: number | null;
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
  urgent: boolean;
  /** extra PKR for urgent handling — null until set in admin */
  urgentFee: number | null;
  types: VisaType[];
  /** country-specific documents added on top of the standard list */
  extraDocs: string[];
  notes: string[];
  image?: string | null;
}

// ─── STANDARD DOCUMENT LISTS ───
const BASE_DOCS = [
  "Passport valid for at least 6 months, with 2 blank pages",
  "CNIC copy (front and back)",
  "Recent passport-size photo with white background",
  "Polio vaccination certificate (required for travel from Pakistan)",
];
const EMBASSY_DOCS = [
  "Bank statement for the last 6 months, with maintenance letter",
  "Tax returns / NTN certificate",
  "Employment letter and salary slips, or business registration documents",
  "Flight reservation and hotel booking",
  "Cover letter explaining the purpose of travel",
];
const EVISA_DOCS = [
  "Clear scan of passport bio page",
  "Return flight reservation",
  "Hotel booking or host's address",
];

export function documentsFor(c: VisaCountry): string[] {
  const list = [...BASE_DOCS, ...(c.kind === "Embassy visa" ? EMBASSY_DOCS : EVISA_DOCS), ...c.extraDocs];
  return Array.from(new Set(list));
}

// ─── CATALOGUE HELPERS ───
const TOURIST = (extra: Partial<VisaType> = {}): VisaType => ({
  name: "Tourist visa",
  purpose: "Holidays, sightseeing and short leisure trips",
  govFee: null,
  serviceFee: null,
  ...extra,
});
const VISIT = (extra: Partial<VisaType> = {}): VisaType => ({
  name: "Family visit visa",
  purpose: "Visiting relatives or friends who live there",
  govFee: null,
  serviceFee: null,
  ...extra,
});
const BUSINESS = (extra: Partial<VisaType> = {}): VisaType => ({
  name: "Business visa",
  purpose: "Meetings, conferences and trade fairs",
  govFee: null,
  serviceFee: null,
  ...extra,
});

type Seed = Omit<VisaCountry, "active" | "sort" | "urgentFee" | "extraDocs" | "notes" | "types" | "urgent"> &
  Partial<Pick<VisaCountry, "extraDocs" | "notes" | "types" | "urgent">>;

const SEED: Seed[] = [
  // Middle East
  { slug: "uae", name: "United Arab Emirates", flag: "ae", region: "Middle East", kind: "eVisa", popular: true, processing: "3–5 working days", types: [TOURIST({ name: "Tourist visa — 30 days" }), TOURIST({ name: "Tourist visa — 60 days" }), VISIT()] },
  { slug: "saudi-arabia", name: "Saudi Arabia", flag: "sa", region: "Middle East", kind: "eVisa", popular: true, processing: "3–7 working days", types: [{ name: "Umrah visa", purpose: "Umrah — usually booked with a package", govFee: null, serviceFee: null }, VISIT(), BUSINESS()], notes: ["Tourist eVisa eligibility for Pakistani passports depends on holding a valid US, UK or Schengen visa — we check this for you."] },
  { slug: "qatar", name: "Qatar", flag: "qa", region: "Middle East", kind: "eVisa", popular: false, processing: "5–7 working days", types: [TOURIST(), VISIT()] },
  { slug: "oman", name: "Oman", flag: "om", region: "Middle East", kind: "eVisa", popular: false, processing: "3–5 working days", types: [TOURIST(), VISIT()] },
  { slug: "bahrain", name: "Bahrain", flag: "bh", region: "Middle East", kind: "eVisa", popular: false, processing: "5–7 working days", types: [TOURIST(), VISIT()] },
  { slug: "jordan", name: "Jordan", flag: "jo", region: "Middle East", kind: "Embassy visa", popular: false, processing: "10–15 working days", types: [TOURIST()] },
  { slug: "egypt", name: "Egypt", flag: "eg", region: "Africa & Oceania", kind: "Embassy visa", popular: false, processing: "10–15 working days", types: [TOURIST(), BUSINESS()] },

  // Europe
  { slug: "uk", name: "United Kingdom", flag: "gb", region: "Europe", kind: "Embassy visa", popular: true, processing: "3–4 weeks", types: [TOURIST({ name: "Standard Visitor visa", purpose: "Tourism, family visits and business meetings", validity: "6 months, 2, 5 or 10 years" })], extraDocs: ["Biometrics appointment at the visa application centre", "Property documents / proof of ties to Pakistan"] },
  { slug: "schengen", name: "Schengen (Europe)", flag: "eu", region: "Europe", kind: "Embassy visa", popular: true, processing: "2–4 weeks", types: [TOURIST({ name: "Schengen tourist visa", stay: "Up to 90 days in any 180", purpose: "One visa for 29 European countries" }), VISIT(), BUSINESS()], extraDocs: ["Travel medical insurance (minimum €30,000 cover)", "Day-by-day itinerary"], notes: ["You apply to the country where you will spend the most nights — we tell you which embassy to use."] },
  { slug: "france", name: "France", flag: "fr", region: "Europe", kind: "Embassy visa", popular: false, processing: "2–4 weeks", types: [TOURIST({ name: "Schengen tourist visa" })], extraDocs: ["Travel medical insurance (minimum €30,000 cover)"] },
  { slug: "italy", name: "Italy", flag: "it", region: "Europe", kind: "Embassy visa", popular: false, processing: "2–4 weeks", types: [TOURIST({ name: "Schengen tourist visa" })], extraDocs: ["Travel medical insurance (minimum €30,000 cover)"] },
  { slug: "spain", name: "Spain", flag: "es", region: "Europe", kind: "Embassy visa", popular: false, processing: "2–4 weeks", types: [TOURIST({ name: "Schengen tourist visa" })], extraDocs: ["Travel medical insurance (minimum €30,000 cover)"] },
  { slug: "germany", name: "Germany", flag: "de", region: "Europe", kind: "Embassy visa", popular: false, processing: "3–6 weeks", types: [TOURIST({ name: "Schengen tourist visa" }), BUSINESS()], extraDocs: ["Travel medical insurance (minimum €30,000 cover)"] },
  { slug: "switzerland", name: "Switzerland", flag: "ch", region: "Europe", kind: "Embassy visa", popular: false, processing: "2–4 weeks", types: [TOURIST({ name: "Schengen tourist visa" })], extraDocs: ["Travel medical insurance (minimum €30,000 cover)"] },
  { slug: "netherlands", name: "Netherlands", flag: "nl", region: "Europe", kind: "Embassy visa", popular: false, processing: "2–4 weeks", types: [TOURIST({ name: "Schengen tourist visa" })], extraDocs: ["Travel medical insurance (minimum €30,000 cover)"] },
  { slug: "greece", name: "Greece", flag: "gr", region: "Europe", kind: "Embassy visa", popular: false, processing: "2–4 weeks", types: [TOURIST({ name: "Schengen tourist visa" })], extraDocs: ["Travel medical insurance (minimum €30,000 cover)"] },
  { slug: "ireland", name: "Ireland", flag: "ie", region: "Europe", kind: "Embassy visa", popular: false, processing: "4–8 weeks", types: [TOURIST(), VISIT()] },
  { slug: "turkey", name: "Turkey", flag: "tr", region: "Europe", kind: "Embassy visa", popular: true, processing: "2–3 weeks", types: [TOURIST(), BUSINESS()], notes: ["Holders of a valid US, UK or Schengen visa may qualify for Turkey's eVisa instead — usually within 48 hours."] },
  { slug: "georgia", name: "Georgia", flag: "ge", region: "Europe", kind: "eVisa", popular: false, processing: "5–10 working days", types: [TOURIST()] },
  { slug: "azerbaijan", name: "Azerbaijan", flag: "az", region: "Europe", kind: "eVisa", popular: true, processing: "3–5 working days", types: [TOURIST({ stay: "Up to 30 days" })] },

  // Americas
  { slug: "usa", name: "United States", flag: "us", region: "Americas", kind: "Embassy visa", popular: true, processing: "Depends on interview date", types: [TOURIST({ name: "B1/B2 visitor visa", purpose: "Tourism, family visits and business trips" })], extraDocs: ["DS-160 confirmation page (we fill this for you)", "Interview at the US Embassy / Consulate", "Proof of strong ties to Pakistan (job, property, family)"], notes: ["Interview wait times change week to week — we book the earliest slot and prepare you for the interview."] },
  { slug: "canada", name: "Canada", flag: "ca", region: "Americas", kind: "Embassy visa", popular: true, processing: "4–12 weeks", types: [TOURIST({ name: "Visitor visa (TRV)", purpose: "Tourism and family visits" }), BUSINESS()], extraDocs: ["Biometrics at the visa application centre", "Invitation letter (for family visits)"] },
  { slug: "mexico", name: "Mexico", flag: "mx", region: "Americas", kind: "Embassy visa", popular: false, processing: "2–4 weeks", types: [TOURIST()], notes: ["Travellers with a valid US visa may be able to enter without a Mexican visa — ask us."] },
  { slug: "brazil", name: "Brazil", flag: "br", region: "Americas", kind: "Embassy visa", popular: false, processing: "2–4 weeks", types: [TOURIST()] },

  // East Asia
  { slug: "china", name: "China", flag: "cn", region: "East Asia", kind: "Embassy visa", popular: true, processing: "5–10 working days", types: [TOURIST({ name: "Tourist visa (L)" }), BUSINESS({ name: "Business visa (M)" })], extraDocs: ["Invitation letter (for business visas)"] },
  { slug: "japan", name: "Japan", flag: "jp", region: "East Asia", kind: "Embassy visa", popular: true, processing: "7–10 working days", types: [TOURIST(), BUSINESS()], extraDocs: ["Day-by-day itinerary in Japan"] },
  { slug: "south-korea", name: "South Korea", flag: "kr", region: "East Asia", kind: "Embassy visa", popular: false, processing: "2–3 weeks", types: [TOURIST(), BUSINESS()] },
  { slug: "hong-kong", name: "Hong Kong", flag: "hk", region: "East Asia", kind: "Embassy visa", popular: false, processing: "4–6 weeks", types: [TOURIST({ name: "Visit visa" })] },

  // Southeast Asia
  { slug: "malaysia", name: "Malaysia", flag: "my", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "3–5 working days", types: [TOURIST()] },
  { slug: "thailand", name: "Thailand", flag: "th", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "7–10 working days", types: [TOURIST()], extraDocs: ["Bank statement for the last 6 months"] },
  { slug: "singapore", name: "Singapore", flag: "sg", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "5–7 working days", types: [TOURIST()], extraDocs: ["Bank statement for the last 6 months"] },
  { slug: "indonesia", name: "Indonesia (Bali)", flag: "id", region: "Southeast Asia", kind: "eVisa", popular: true, processing: "5–7 working days", types: [TOURIST()], extraDocs: ["Bank statement for the last 3 months"] },
  { slug: "vietnam", name: "Vietnam", flag: "vn", region: "Southeast Asia", kind: "eVisa", popular: false, processing: "5–7 working days", types: [TOURIST()] },
  { slug: "cambodia", name: "Cambodia", flag: "kh", region: "Southeast Asia", kind: "eVisa", popular: false, processing: "3–5 working days", types: [TOURIST()] },
  { slug: "philippines", name: "Philippines", flag: "ph", region: "Southeast Asia", kind: "Embassy visa", popular: false, processing: "2–3 weeks", types: [TOURIST()] },

  // South & Central Asia
  { slug: "sri-lanka", name: "Sri Lanka", flag: "lk", region: "South & Central Asia", kind: "ETA", popular: true, processing: "2–4 working days", types: [TOURIST({ name: "Tourist ETA" })] },
  { slug: "maldives", name: "Maldives", flag: "mv", region: "South & Central Asia", kind: "On arrival", popular: true, processing: "Pre-arrival form, 1–2 days", types: [TOURIST({ name: "Tourist visa on arrival", stay: "Up to 30 days" })], extraDocs: ["Confirmed resort / hotel booking", "Traveller declaration (IMUGA) — we submit it for you"] },
  { slug: "uzbekistan", name: "Uzbekistan", flag: "uz", region: "South & Central Asia", kind: "eVisa", popular: false, processing: "3–5 working days", types: [TOURIST()] },
  { slug: "kazakhstan", name: "Kazakhstan", flag: "kz", region: "South & Central Asia", kind: "eVisa", popular: false, processing: "5–7 working days", types: [TOURIST(), BUSINESS()] },
  { slug: "kyrgyzstan", name: "Kyrgyzstan", flag: "kg", region: "South & Central Asia", kind: "eVisa", popular: false, processing: "5–7 working days", types: [TOURIST()] },

  // Africa & Oceania
  { slug: "australia", name: "Australia", flag: "au", region: "Africa & Oceania", kind: "eVisa", popular: true, processing: "3–6 weeks", types: [TOURIST({ name: "Visitor visa (subclass 600)", purpose: "Tourism and family visits" })], extraDocs: ["Biometrics, if requested", "Health check, if requested"] },
  { slug: "new-zealand", name: "New Zealand", flag: "nz", region: "Africa & Oceania", kind: "eVisa", popular: false, processing: "3–6 weeks", types: [TOURIST({ name: "Visitor visa" })] },
  { slug: "south-africa", name: "South Africa", flag: "za", region: "Africa & Oceania", kind: "Embassy visa", popular: false, processing: "2–4 weeks", types: [TOURIST()] },
  { slug: "kenya", name: "Kenya", flag: "ke", region: "Africa & Oceania", kind: "ETA", popular: false, processing: "3–5 working days", types: [TOURIST({ name: "Electronic travel authorisation" })] },
  { slug: "tanzania", name: "Tanzania", flag: "tz", region: "Africa & Oceania", kind: "eVisa", popular: false, processing: "7–10 working days", types: [TOURIST()] },
  { slug: "morocco", name: "Morocco", flag: "ma", region: "Africa & Oceania", kind: "Embassy visa", popular: false, processing: "2–3 weeks", types: [TOURIST()] },
];

export const VISA_SEED: VisaCountry[] = SEED.map((s, i) => ({
  types: [TOURIST()],
  extraDocs: [],
  notes: [],
  urgent: true,
  ...s,
  urgentFee: null,
  active: true,
  sort: (i + 1) * 10,
}));

/** Merge admin overrides (from the database) onto the starting catalogue. */
export function mergeCountries(overrides: { slug: string; data: Partial<VisaCountry> }[]): VisaCountry[] {
  const map = new Map<string, VisaCountry>(VISA_SEED.map((c) => [c.slug, c]));
  for (const o of overrides) {
    const base = map.get(o.slug);
    if (base) map.set(o.slug, { ...base, ...o.data, slug: o.slug });
    else if (o.data?.name) map.set(o.slug, { ...VISA_SEED_DEFAULTS, ...o.data, slug: o.slug } as VisaCountry);
  }
  return Array.from(map.values()).sort((a, b) => a.sort - b.sort);
}

export const VISA_SEED_DEFAULTS: Omit<VisaCountry, "slug" | "name"> = {
  flag: "un",
  region: "Middle East",
  kind: "Embassy visa",
  popular: false,
  active: true,
  sort: 1000,
  processing: "",
  urgent: true,
  urgentFee: null,
  types: [TOURIST()],
  extraDocs: [],
  notes: [],
  image: null,
};

// ─── MONEY ───
export function pkr(n: number) {
  return `PKR ${Math.round(n).toLocaleString("en-PK")}`;
}

/** Lowest complete price (embassy + service) across a country's visa types. */
export function fromPrice(c: VisaCountry): number | null {
  const totals = c.types
    .filter((t) => t.govFee !== null && t.serviceFee !== null)
    .map((t) => (t.govFee as number) + (t.serviceFee as number));
  return totals.length ? Math.min(...totals) : null;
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
    a: "Two separate amounts. The embassy / government fee goes to the destination country. Our service fee covers document checking, form filling, appointment booking and support until the decision. Both are shown separately before you apply.",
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
