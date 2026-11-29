import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE_URL } from "@/app/lib/site";

const MAX_BODY_CHARS = 5000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

// Bunyadi limit. Serverless par har instance ki apni yaadasht hoti hai,
// is liye ye poori hifazat nahi, sirf ek pehli deewar hai.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_REQUESTS;
}

function allowedOrigins(): string[] {
  const origins = [new URL(SITE_URL).origin];
  if (process.env.VERCEL_URL) origins.push(`https://${process.env.VERCEL_URL}`);
  return origins;
}

function clean(value: unknown, maxLength: number): string {
  return String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, maxLength);
}

async function verifyTurnstile(
  token: string,
  secret: string,
  ip: string
): Promise<boolean> {
  const params = new URLSearchParams({ secret, response: token });
  if (ip !== "unknown") params.set("remoteip", ip);

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: params,
      signal: AbortSignal.timeout(5000),
    }
  );
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

export async function POST(request: Request) {
  // 1. Sirf apni site se aaya hua form
  const origin = request.headers.get("origin");
  if (!origin || !allowedOrigins().includes(origin)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // 2. Sirf JSON
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ error: "Unsupported media type" }, { status: 415 });
  }

  // 3. Rate limit
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": "600" } }
    );
  }

  // 4. Size aur JSON ki jaanch
  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) {
    return NextResponse.json({ error: "Request too large" }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("Not an object");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: insaan ko ye field nazar nahi aata, bots bhar dete hain
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  // 5. Cloudflare Turnstile ki jaanch
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (!turnstileSecret) {
    console.error("Turnstile is not configured");
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }

  const token =
    typeof body.turnstileToken === "string" ? body.turnstileToken : "";
  if (!token || token.length > 2048) {
    return NextResponse.json(
      { error: "Please complete the security check" },
      { status: 400 }
    );
  }

  try {
    const human = await verifyTurnstile(token, turnstileSecret, ip);
    if (!human) {
      return NextResponse.json(
        { error: "Security check failed. Please try again." },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Turnstile verification error:", (error as Error).name);
    return NextResponse.json(
      { error: "Verification is unavailable. Please try again." },
      { status: 503 }
    );
  }

  // Har field khud chuni hai, poora body kabhi nahi li
  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  const treatment = clean(body.treatment, 100);
  const date = clean(body.date, 30);
  const message = String(body.message ?? "").trim().slice(0, 500);

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your name" }, { status: 400 });
  }
  if (!/^[0-9+\-\s]{7,20}$/.test(phone)) {
    return NextResponse.json(
      { error: "Please enter a valid phone number" },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO_EMAIL;
  const from = process.env.BOOKING_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error("Booking email is not configured");
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    subject: `New appointment request: ${name}`,
    text: [
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      `Treatment: ${treatment || "Not selected"}`,
      `Preferred date: ${date || "Not selected"}`,
      `Message: ${message || "-"}`,
    ].join("\n"),
  });

  if (error) {
    // Mareez ki maloomat log mein nahi, sirf error ka naam
    console.error("Resend error:", error.name);
    return NextResponse.json({ error: "Could not send" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}