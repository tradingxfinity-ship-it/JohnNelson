/**
 * Send an event to Google Analytics 4, if it is installed (NEXT_PUBLIC_GA_ID).
 * Never pass names, emails, phone numbers or messages: GA must not receive personal details.
 */
type Gtag = (command: "event", name: string, params?: Record<string, string | number>) => void;

export function trackEvent(name: string, params?: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", name, params);
}
