/**
 * The site's public address, with no trailing slash. Used for canonical links,
 * the sitemap, structured data, and share previews.
 *
 * Production uses the custom domain, www.getitsoldrealty.com (the bare domain
 * redirects there). NEXT_PUBLIC_SITE_URL overrides it if the address changes.
 */
const DEFAULT_URL = process.env.NODE_ENV === "production" ? "https://www.getitsoldrealty.com" : "http://localhost:3000";

function resolveSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_URL;
  return (/^https?:\/\//.test(url) ? url : `https://${url}`).replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl();
