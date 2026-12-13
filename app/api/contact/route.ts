import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as
    | { name?: string; email?: string; message?: string; website?: string }
    | null;

  if (!body || body.website) return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  if (!body.name || body.name.length > 100) return NextResponse.json({ error: "Invalid name" }, { status: 400 });
  if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  if (!body.message || body.message.length < 10 || body.message.length > 5000) return NextResponse.json({ error: "Invalid message" }, { status: 400 });

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ ok: true, message: "Message received." });
  }

  const resend = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || "rahulkumardayscame@gmail.com"],
      reply_to: body.email,
      subject: `Portfolio message from ${body.name}`,
      text: String(body.message),
    }),
  });

  if (!resend.ok) return NextResponse.json({ error: "Unable to send message" }, { status: 502 });
  return NextResponse.json({ ok: true, message: "Message sent successfully." });
}
