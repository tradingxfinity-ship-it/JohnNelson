"use client";

import Script from "next/script";
import { useEffect } from "react";
import { trackEvent } from "@/lib/track";

/** The business's GA4 property ("Get It Sold Realty"). Measurement IDs are public; only live production builds report to it. */
const PRODUCTION_GA_ID = "G-LLWL6RDXQL";
const GA_ID =
  process.env.NEXT_PUBLIC_GA_ID || (process.env.NEXT_PUBLIC_VERCEL_ENV === "production" ? PRODUCTION_GA_ID : undefined);

/**
 * Google Analytics 4. Loads on the live (Vercel production) site, or wherever NEXT_PUBLIC_GA_ID is set.
 * Local and preview builds send nothing, so test visits don't skew the numbers.
 * Page views on in-site navigation are recorded by GA4's enhanced measurement
 * ("page changes based on browser history events", on by default).
 * Phone, text and email link clicks are sent as contact events.
 * The tag loads after the page has finished loading, so it doesn't slow the first view.
 */
export function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID) return;
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const method = href.startsWith("tel:") ? "phone" : href.startsWith("sms:") ? "text" : href.startsWith("mailto:") ? "email" : null;
      if (method) trackEvent("contact_click", { method, page_path: window.location.pathname });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID || !/^G-[A-Z0-9]+$/.test(GA_ID)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      <Script id="ga4-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
