import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: insaan ko ye field nazar nahi aata, bots bhar dete hain
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const treatment = String(body.treatment ?? "").trim();
  const date = String(body.date ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ error: "Please enter your name" }, { status: 400 });
  }
  if (!/^[0-9+\-\s]{7,20}$/.test(phone)) {
    return NextResponse.json({ error: "Please enter a valid phone number" }, { status: 400 });
  }
  if (treatment.length > 100 || date.length > 30 || message.length > 500) {
    return NextResponse.json({ error: "Invalid details" }, { status: 400 });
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
    console.error("Resend error:", error);
    return NextResponse.json({ error: "Could not send" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}