import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const MAX_BYTES = 10 * 1024 * 1024;
const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  heic: "image/heic",
  pdf: "application/pdf",
};

// POST /api/visa/upload — public: one applicant document into the PRIVATE
// visa-docs bucket. Returns only the storage path; files are viewed by admins
// through short-lived signed links (/api/visa/document).
export async function POST(request: NextRequest) {
  let file: File | null = null;
  try {
    file = (await request.formData()).get("file") as File | null;
  } catch {
    // handled below
  }
  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "No file received." }, { status: 400 });
  }

  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (!TYPES[ext]) {
    return NextResponse.json({ error: "Please upload a photo (JPG, PNG, HEIC) or a PDF." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File is larger than 10 MB." }, { status: 400 });
  }

  const month = new Date().toISOString().slice(0, 7);
  const path = `incoming/${month}/${randomUUID()}.${ext}`;

  const { error } = await createAdminClient()
    .storage.from("visa-docs")
    .upload(path, file, { contentType: TYPES[ext], upsert: false });
  if (error) {
    return NextResponse.json({ error: "Upload failed. You can also send documents on WhatsApp." }, { status: 500 });
  }

  return NextResponse.json({ path }, { status: 201 });
}
