import { createAdminClient } from "@/lib/supabase/admin";
import { mergeCountries, VISA_SEED, type VisaCountry } from "@/lib/visa";

/**
 * The full VisaJet catalogue: starting data merged with admin edits.
 * Falls back to the starting data when Supabase isn't configured or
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
    // keep the starting data
  }
  return includeInactive ? list : list.filter((c) => c.active);
}

export async function getVisaCountry(slug: string): Promise<VisaCountry | null> {
  const list = await getVisaCountries();
  return list.find((c) => c.slug === slug) ?? null;
}
