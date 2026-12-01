import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Guard for admin-only API handlers. Returns a 401 response when the caller
 * isn't signed in to the admin panel, or null when they are.
 */
export async function requireAdmin(): Promise<NextResponse | null> {
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) return null;
  } catch {
    // fall through
  }
  return NextResponse.json({ error: "Not signed in" }, { status: 401 });
}
