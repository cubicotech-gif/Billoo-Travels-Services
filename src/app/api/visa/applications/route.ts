import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/requireAdmin";
import { getRates, getVisaCountry } from "@/lib/visaServer";
import { APPLICATION_STATUSES, routeTotalUsd } from "@/lib/visa";

export const dynamic = "force-dynamic";

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function makeRef() {
  // e.g. VJ-7K3QX9 — no 0/O/1/I to keep it easy to read out on the phone
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = randomBytes(6);
  return "VJ-" + Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

// POST /api/visa/applications — public: submit an application
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const fullName = str(body.fullName, 120);
  const phone = str(body.phone, 40);
  const email = str(body.email, 160);
  if (!fullName || !phone || !email) {
    return NextResponse.json({ error: "Name, phone and email are required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const country = await getVisaCountry(str(body.countrySlug, 60));
  if (!country) return NextResponse.json({ error: "Unknown destination." }, { status: 400 });

  const route = country.routes.find((r) => r.id === str(body.routeId, 80));
  const conditional = route && !route.main ? route : undefined;
  const type = country.types.find((t) => t.name === str(body.visaType, 120)) ?? country.types[0];
  const speed = body.speed === "urgent" && country.urgent ? "urgent" : "standard";
  const travellers = Math.min(Math.max(parseInt(String(body.travellers)) || 1, 1), 20);

  // Price (USD) is worked out here from the catalogue — never trusted from the browser.
  const unit = routeTotalUsd(country, conditional, type, await getRates(), speed === "urgent");
  const quoted = unit !== null ? Math.round(unit * travellers * 100) / 100 : null;

  const documents = Array.isArray(body.documents)
    ? (body.documents as unknown[])
        .slice(0, 20)
        .map((d) => {
          const o = (d || {}) as Record<string, unknown>;
          return { label: str(o.label, 160), name: str(o.name, 160), path: str(o.path, 200) };
        })
        .filter((d) => d.path.startsWith("incoming/") && !d.path.includes(".."))
    : [];

  const travelDate = str(body.travelDate, 10);
  const ref = makeRef();

  const { error } = await createAdminClient()
    .from("visa_applications")
    .insert({
      ref,
      country_slug: country.slug,
      country_name: country.name,
      visa_type: conditional ? conditional.name : type.name,
      route: conditional ? conditional.id : "standard",
      speed,
      nationality: str(body.nationality, 60) || "Pakistan",
      full_name: fullName,
      phone,
      email,
      city: str(body.city, 80) || null,
      travel_date: /^\d{4}-\d{2}-\d{2}$/.test(travelDate) ? travelDate : null,
      travellers,
      notes: str(body.notes, 2000) || null,
      documents,
      quoted_total: quoted,
    });

  if (error) {
    // Keep the lead even if the visa tables haven't been created yet.
    if (error.code === "42P01") {
      await createAdminClient()
        .from("contact_messages")
        .insert({
          full_name: fullName,
          email,
          phone,
          destination: country.name,
          package_interest: `VisaJet — ${type.name}`,
          message: `Visa application ${ref} (${speed}, ${travellers} traveller(s)). ${str(body.notes, 1000)}`,
          status: "new",
        });
      return NextResponse.json({ ref, quoted }, { status: 201 });
    }
    return NextResponse.json({ error: "Could not save your application. Please try again or WhatsApp us." }, { status: 500 });
  }

  return NextResponse.json({ ref, quoted }, { status: 201 });
}

// GET /api/visa/applications — admin: list
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { data, error } = await createAdminClient()
    .from("visa_applications")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) {
    if (error.code === "42P01") return NextResponse.json({ applications: [], tableExists: false });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ applications: data, tableExists: true });
}

// PATCH /api/visa/applications — admin: update status / notes. Body: { id, status?, admin_notes? }
export async function PATCH(request: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id, status, admin_notes } = await request.json();
  if (!id) return NextResponse.json({ error: "id is required" }, { status: 400 });

  const patch: Record<string, unknown> = {};
  if (status !== undefined) {
    if (!(APPLICATION_STATUSES as readonly string[]).includes(status)) {
      return NextResponse.json({ error: "Unknown status" }, { status: 400 });
    }
    patch.status = status;
  }
  if (admin_notes !== undefined) patch.admin_notes = str(admin_notes, 4000) || null;

  const { error } = await createAdminClient().from("visa_applications").update(patch).eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
