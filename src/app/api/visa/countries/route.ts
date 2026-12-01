import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/requireAdmin";
import { getVisaCountries } from "@/lib/visaServer";

export const dynamic = "force-dynamic";

// GET /api/visa/countries — public catalogue (?all=1 includes hidden countries, admin only)
export async function GET(request: NextRequest) {
  const all = request.nextUrl.searchParams.get("all") === "1";
  if (all) {
    const denied = await requireAdmin();
    if (denied) return denied;
  }
  const countries = await getVisaCountries(all);

  let tableExists = true;
  if (all) {
    const { error } = await createAdminClient().from("visa_countries").select("slug").limit(1);
    if (error?.code === "42P01") tableExists = false;
  }
  return NextResponse.json({ countries, tableExists });
}

// PUT /api/visa/countries — admin: save a country. Body: { slug, data }
export async function PUT(request: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { slug, data } = await request.json();
  if (!slug || typeof slug !== "string" || !/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ error: "Slug must be lowercase letters, numbers and dashes" }, { status: 400 });
  }
  if (!data || typeof data !== "object" || !data.name) {
    return NextResponse.json({ error: "Country name is required" }, { status: 400 });
  }

  const { error } = await createAdminClient()
    .from("visa_countries")
    .upsert({ slug, data: { ...data, slug }, updated_at: new Date().toISOString() });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  revalidatePath("/visa");
  revalidatePath(`/visa/${slug}`);
  return NextResponse.json({ ok: true });
}
