import { NextResponse, type NextRequest } from "next/server";
import { getSearchPlace } from "@/content/searchPlaces";
import { EmailNotConfiguredError, sendEmail } from "@/lib/email";
import { looksLikeBot, MAX_BODY_BYTES, rateLimited } from "@/lib/formGuard";
import { buildInquiryEmail } from "@/lib/inquiryEmail";
import { describeFilters, readFilters } from "@/lib/listingFormat";
import { SITE_URL } from "@/lib/siteUrl";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** "Email me new listings": sends the request to Irma and John, who set up the alerts. */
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
  const phone = str("phone", 40);
  const errors: Record<string, string> = {};
  if (!name) errors.name = "Enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (phone && phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a valid phone number, or leave it blank.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors, message: "Please check the highlighted fields." }, { status: 422 });

  // Rebuild the search from its query string, so only known filters reach the email
  const query = new URLSearchParams(str("query", 600));
  const filters = readFilters(Object.fromEntries(query));
  const place = getSearchPlace(str("place", 60));
  if (place) filters.place = place;
  const clean = new URLSearchParams();
  for (const k of ["area", "min", "max", "beds", "baths", "type", "sqft", "acres", "year"]) {
    const v = query.get(k);
    if (v && /^[\w .,'-]{1,60}$/.test(v)) clean.set(k, v);
  }
  const link = `${SITE_URL}${place ? `/homes-for-sale/${place.slug}` : "/homes"}${clean.size ? `?${clean}` : ""}`;

  const { subject, text, html } = buildInquiryEmail({
    type: "alert",
    name,
    email,
    phone,
    details: [
      ["Search", describeFilters(filters)],
      ["Search link", link],
    ],
    notes: "Please set up email alerts for new listings that match this search.",
    submittedAt: new Date().toLocaleString("en-US", { timeZone: "America/Chicago", dateStyle: "medium", timeStyle: "short" }),
    siteUrl: SITE_URL,
  });

  try {
    await sendEmail({ subject, text, html, replyTo: email });
  } catch (err) {
    console.error("[alerts] email failed:", err instanceof EmailNotConfiguredError ? err.message : err);
    return NextResponse.json({ ok: false, message: "Your request wasn’t sent because of a problem on our end." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
