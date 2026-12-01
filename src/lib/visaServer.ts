import { createAdminClient } from "@/lib/supabase/admin";
import { FALLBACK_RATES, type Rates, type VisaCountry } from "@/lib/visa";
import { mergeCountries, VISA_SEED } from "@/lib/visaCatalog";

/**
 * The full VisaJet catalogue: researched data merged with admin edits.
 * Falls back to the researched data when Supabase isn't configured or
 * migration 014 hasn't been run, so the pages always render.
 */
export async function getVisaCountries(includeInactive = false): Promise<VisaCountry[]> {
  let list = VISA_SEED;
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createAdminClient();
      const { data, error } = await supabase.from("visa_countries").select("slug,data");
      if (!error && data) list = mergeCountries(data as { slug: string; data: Partial<VisaCountry> }[]);
    }
  } catch {
    // keep the researched data
  }
  return includeInactive ? list : list.filter((c) => c.active);
}

export async function getVisaCountry(slug: string): Promise<VisaCountry | null> {
  const list = await getVisaCountries();
  return list.find((c) => c.slug === slug) ?? null;
}

/**
 * Exchange rates (units per 1 USD) used to turn government fees into an
 * approximate USD / PKR total. Refreshed twice a day; falls back to a
 * built-in snapshot if the feed is unreachable.
 */
export async function getRates(): Promise<Rates> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", { next: { revalidate: 43200 } });
    if (res.ok) {
      const d = await res.json();
      if (d?.result === "success" && d.rates?.PKR) return { ...FALLBACK_RATES, ...d.rates };
    }
  } catch {
    // use the snapshot
  }
  return FALLBACK_RATES;
}
