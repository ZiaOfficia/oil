import { NextResponse } from "next/server";
import { services, site } from "@/lib/site";

/**
 * Enquiry endpoint. Sends the enquiry by email through Resend (https://resend.com).
 * Set RESEND_API_KEY and ENQUIRY_TO (the inbox) in the host's environment.
 * ENQUIRY_FROM must be an address on a domain verified in Resend.
 */
export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { name = "", company = "", email = "", phone = "", service = "", message = "", website = "" } = body;
  if (website) return NextResponse.json({ ok: true }); // honeypot: silently drop bots
  if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || message.trim().length < 5) {
    return NextResponse.json({ error: "Please fill in your name, a valid email and your message." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO || site.email;
  const from = process.env.ENQUIRY_FROM || "Website <onboarding@resend.dev>";
  if (!key) {
    return NextResponse.json({ error: "Email sending is not configured yet. Please email or WhatsApp us directly." }, { status: 503 });
  }

  const serviceName = services.find((s) => s.slug === service)?.name || "General enquiry";
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const rows: [string, string][] = [
    ["Name", name],
    ["Company", company],
    ["Email", email],
    ["Phone", phone],
    ["Service", serviceName],
  ];
  const html = `<h2>New website enquiry</h2><table>${rows
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`)
    .join("")}</table><p>${esc(message).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Enquiry: ${serviceName} from ${name}`, html }),
  });
  if (!res.ok) return NextResponse.json({ error: "We could not send your enquiry. Please email or WhatsApp us." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
