import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(254),
  service: z.string().trim().min(2).max(100),
  message: z.string().trim().min(10).max(4000),
  website: z.string().optional().default("")
});

const memoryHits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

async function rateLimit(ip: string) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const key = `sarva-contact:${ip}`;
    const result = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, 600]
      ]),
      cache: "no-store"
    });
    if (!result.ok) return false;
    const data = await result.json();
    return Number(data?.[0]?.result ?? 0) <= MAX_REQUESTS;
  }
  const now = Date.now();
  const current = memoryHits.get(ip);
  if (!current || current.resetAt < now) {
    memoryHits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  current.count += 1;
  return current.count <= MAX_REQUESTS;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
    } catch {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  if (!(await rateLimit(ip))) return NextResponse.json({ error: "Too many enquiries. Please try again in a little while or contact us on WhatsApp." }, { status: 429 });

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 }); }

  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return NextResponse.json({ error: "The contact form is not configured yet. Please email us or use WhatsApp." }, { status: 503 });
  }

  const { name, email, service, message } = parsed.data;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from, to: [to], reply_to: email,
      subject: `New Sarva enquiry — ${service}`,
      text: `New project enquiry\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`
    }),
    cache: "no-store"
  });

  if (!response.ok) {
    return NextResponse.json({ error: "We couldn't send your message right now. Please email us or use WhatsApp." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
