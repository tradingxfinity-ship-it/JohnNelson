import { NextResponse, type NextRequest } from "next/server";
import { EmailNotConfiguredError, sendEmail } from "@/lib/email";
import { looksLikeBot, MAX_BODY_BYTES, rateLimited } from "@/lib/formGuard";
import { buildInquiryEmail } from "@/lib/inquiryEmail";
import { SITE_URL } from "@/lib/siteUrl";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HELPED = ["Bought a home", "Sold a home", "Bought and sold", "Rented a home", "Other"];

/**
 * "Share your experience": a past client's testimonial goes to Irma and John by
 * email. Nothing is published automatically; quotes the client agreed to share
 * are added to site.zillow.testimonials by hand.
 */
export async function POST(req: NextRequest) {
  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return NextResponse.json({ ok: false, message: "That request is too large." }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
  } catch {
    return NextResponse.json({ ok: false, message: "We couldn’t read that request." }, { status: 400 });
  }
  if (looksLikeBot(body)) return NextResponse.json({ ok: true });
  if (rateLimited(req)) {
    return NextResponse.json({ ok: false, message: "Too many requests in a short time. Please wait a few minutes." }, { status: 429 });
  }

  const str = (k: string, max: number) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, max) : "");
  const name = str("name", 120);
  const email = str("email", 120);
  const helped = str("helped", 40);
  const area = str("area", 80);
  const year = str("year", 4);
  const message = str("message", 2000);
  const publish = body.publish === true;

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (!HELPED.includes(helped)) errors.helped = "Choose how Irma and John helped you.";
  if (year && !/^(19|20)\d{2}$/.test(year)) errors.year = "Enter a four-digit year, or leave it blank.";
  if (message.length < 20) errors.message = "Tell us a little more (at least a sentence).";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors, message: "Please check the highlighted fields." }, { status: 422 });

  const { subject, text, html } = buildInquiryEmail({
    type: "testimonial",
    name,
    email,
    details: [
      ["How we helped", helped],
      ["Area", area],
      ["Year", year],
      [
        "OK to publish?",
        publish ? "Yes, with their first name and last initial" : "No, keep it private (don’t put it on the website)",
      ],
    ],
    notes: message,
    submittedAt: new Date().toLocaleString("en-US", { timeZone: "America/Chicago", dateStyle: "medium", timeStyle: "short" }),
    siteUrl: SITE_URL,
  });

  try {
    await sendEmail({ subject, text, html, replyTo: email });
  } catch (err) {
    console.error("[testimonial] email failed:", err instanceof EmailNotConfiguredError ? err.message : err);
    return NextResponse.json({ ok: false, message: "Your review wasn’t sent because of a problem on our end." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
