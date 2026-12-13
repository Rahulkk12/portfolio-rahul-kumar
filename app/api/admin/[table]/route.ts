import { NextRequest, NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";

const allowedTables = new Set([
  "profiles", "projects", "certificates", "skills",
  "achievements", "job_simulations", "social_links", "site_settings",
]);

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.email !== (process.env.ADMIN_EMAIL || "rahulkumardayscame@gmail.com")) {
    return null;
  }
  return supabase;
}

export async function POST(request: NextRequest, context: { params: Promise<{ table: string }> }) {
  const { table } = await context.params;
  if (!allowedTables.has(table)) return NextResponse.json({ error: "Invalid resource" }, { status: 400 });
  const supabase = await requireAdmin();
  if (!supabase) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const record = body as Record<string, unknown>;
  const id = typeof record.id === "string" ? record.id : null;
  delete record.id;

  const query = id
    ? supabase.from(table).update(record).eq("id", id).select().single()
    : supabase.from(table).insert(record).select().single();
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function GET(_request: NextRequest, context: { params: Promise<{ table: string }> }) {
  const { table } = await context.params;
  if (!allowedTables.has(table)) return NextResponse.json({ error: "Invalid resource" }, { status: 400 });
  const supabase = await requireAdmin();
  if (!supabase) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { data, error } = await supabase.from(table).select("*").order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ table: string }> }) {
  const { table } = await context.params;
  if (!allowedTables.has(table)) return NextResponse.json({ error: "Invalid resource" }, { status: 400 });
  const supabase = await requireAdmin();
  if (!supabase) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
