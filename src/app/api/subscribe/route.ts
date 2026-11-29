/**
 * POST /api/subscribe: one email address from the sign-up card
 * (components/capture). Same pattern as /api/contact: per-IP rate limit,
 * honeypot, validation, then the same mail transport and inbox
 * (CONTACT_RECEIVER_EMAIL via lib/mail), with Reply-To set to the visitor.
 *
 * There is no mailing-list provider yet, so the sign-up arrives as an email.
 * That email doubles as the consent record: address, page, time and the exact
 * consent words shown. German practice expects a confirmation (double opt-in)
 * email before any marketing is sent; the notification says so.
 *
 * Sent through the contact sender with its own subject line,
 * "[QentrixAI] New email sign-up".
 */
import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/mail";
import { rateLimit, clientIp } from "@/lib/rateLimit";
import { CONSENT_TEXT } from "@/components/capture/copy";
import { publicEnv } from "@/lib/env";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const limited = rateLimit(`subscribe:${clientIp(req)}`, { limit: 5 });
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, message: "Too many attempts. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSeconds) } }
    );
  }

  let payload: Record<string, unknown> = {};
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON body." }, { status: 400 });
  }

  const email = String(payload.email ?? "").trim();
  const honeypot = String(payload.honeypot ?? "").trim();
  const rawPage = String(payload.page ?? "").trim();
  const page = rawPage.startsWith("/") && rawPage.length <= 200 ? rawPage : "(unknown)";

  if (honeypot.length > 0) {
    // Bots get the same answer as people and nothing is sent.
    return NextResponse.json({ ok: true, message: "Thank you. You're on the list." });
  }

  if (!email) {
    return NextResponse.json(
      { ok: false, message: "Please enter your email address." },
      { status: 400 }
    );
  }
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, message: "That email address looks incomplete. Please check it." },
      { status: 400 }
    );
  }

  const when = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
  const result = await sendContactEmail({
    name: "Email sign-up",
    email,
    service: "Email sign-up (occasional emails about AI in business)",
    message: [
      "New email sign-up from the website.",
      "",
      `Email:    ${email}`,
      `Page:     ${page}`,
      `Time:     ${when}`,
      "",
      "Consent: the visitor typed their address and pressed \"Sign me up\" under this line (no pre-ticked box):",
      `\"${CONSENT_TEXT}\"`,
      "",
      "Keep this email as the consent record. Before sending marketing, send a plain confirmation email",
      "and add the address only once they confirm (double opt-in, expected in Germany).",
    ].join("\n"),
  }, "[QentrixAI] New email sign-up");

  if (!result.ok) {
    if (result.reason) {
      console.warn(`[subscribe] email send failed via ${result.provider}: ${result.reason}`);
    }
    // Same contract as /api/contact when mail is not configured: 202 and an
    // honest message, never a false success.
    return NextResponse.json(
      {
        ok: false,
        message:
          `We couldn't save your sign-up just now. Please email ${publicEnv.profile.email} and we'll add you.`,
        provider: result.provider,
        ...(process.env.NODE_ENV !== "production" && result.reason ? { reason: result.reason } : {}),
      },
      { status: 202 }
    );
  }

  return NextResponse.json({ ok: true, message: "Thank you. You're on the list." });
}
