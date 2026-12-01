import "server-only";
import type { NextRequest } from "next/server";

/** Shared spam and abuse checks for the site's forms. */

export const MAX_BODY_BYTES = 16_000;
const MIN_FILL_MS = 3_000;
const RATE_LIMIT = { max: 5, windowMs: 10 * 60_000 };

// Best-effort per-instance rate limit. Use a shared store (e.g. Upstash) if you need it across instances.
const hits = new Map<string, number[]>();

export function rateLimited(req: NextRequest): boolean {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

/** A filled honeypot or an instant submission: answer with a quiet success and send nothing. */
export function looksLikeBot(body: Record<string, unknown>): boolean {
  const startedAt = Number(body.startedAt);
  return (
    (typeof body.website === "string" && body.website.trim() !== "") ||
    !Number.isFinite(startedAt) ||
    Date.now() - startedAt < MIN_FILL_MS
  );
}
