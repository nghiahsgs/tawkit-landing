import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { LeadSchema } from "@/lib/validators/lead";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot check — silent drop for bots
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  let supabase;
  try {
    supabase = createServerClient();
  } catch {
    // Supabase not configured — graceful degradation (build/dev without real creds)
    return NextResponse.json(
      { error: "service_unavailable" },
      { status: 503 }
    );
  }

  // Dedup: block same email within 60 seconds
  try {
    const { data: recent } = await supabase
      .from("leads")
      .select("id")
      .eq("email", parsed.data.email)
      .gte("created_at", new Date(Date.now() - 60_000).toISOString())
      .maybeSingle();

    if (recent) {
      return NextResponse.json({ ok: true, dedup: true });
    }

    const { error } = await supabase
      .from("leads")
      .insert({ email: parsed.data.email, name: parsed.data.name ?? null });

    if (error) {
      return NextResponse.json({ error: "db" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "db" }, { status: 500 });
  }
}
