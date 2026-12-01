import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/requireAdmin";

export const dynamic = "force-dynamic";

// GET /api/visa/document?path=incoming/... — admin: open an applicant document
// through a signed link that expires after 5 minutes.
export async function GET(request: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const path = request.nextUrl.searchParams.get("path") || "";
  if (!path.startsWith("incoming/") || path.includes("..")) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }

  const { data, error } = await createAdminClient().storage.from("visa-docs").createSignedUrl(path, 300);
  if (error || !data) return NextResponse.json({ error: error?.message || "Not found" }, { status: 404 });
  return NextResponse.redirect(data.signedUrl);
}
