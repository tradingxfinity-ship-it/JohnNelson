"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/track";
import { buttonStyles } from "./ui";

const field =
  "mt-1.5 block w-full rounded-md border border-line bg-white px-3.5 text-base text-blue placeholder:text-slate/60 focus:border-blue focus:outline-none aria-[invalid=true]:border-error";
const HELPED = ["Bought a home", "Sold a home", "Bought and sold", "Rented a home", "Other"];

/**
 * "Share your experience": past clients send a testimonial to Irma and John.
 * Nothing goes on the site automatically; the team adds the quotes the client agreed to share.
 */
export function ShareReview() {
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/testimonial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, publish: data.publish === "yes", startedAt: startedAt.current }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        trackEvent("testimonial_submitted", { publish: data.publish === "yes" ? "yes" : "no" });
        return setStatus("done");
      }
      setErrors(json.errors ?? {});
      setMessage(json.message ?? "Something went wrong. Please try again.");
      setStatus("error");
      const first = Object.keys(json.errors ?? {})[0];
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
    } catch {
      setMessage("We couldn’t reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-lg bg-blue p-6 text-white sm:p-8">
        <p className="text-xl font-medium text-white">Thank you!</p>
        <p className="mt-2 leading-relaxed text-white/80">
          Irma and John have your note, and it means a lot to them.
          {site.zillow.profileUrl && (
            <>
              {" "}
              If you have a minute, a review on{" "}
              <a
                href={`${site.zillow.profileUrl}#reviews`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline underline-offset-4"
              >
                their Zillow profile<span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              helps other families find them too.
            </>
          )}
        </p>
      </div>
    );
  }

  const err = (f: string) =>
    errors[f] ? (
      <span id={id(`${f}-error`)} className="mt-1 block text-sm font-normal text-error">
        {errors[f]}
      </span>
    ) : null;
  const aria = (f: string) => ({
    "aria-invalid": Boolean(errors[f]),
    "aria-describedby": errors[f] ? id(`${f}-error`) : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-lg border border-line p-6 sm:grid-cols-2 sm:p-8">
      <label htmlFor={id("name")} className="text-sm font-medium text-blue">
        Your name
        <input id={id("name")} name="name" type="text" autoComplete="name" required maxLength={120} className={`${field} h-12`} {...aria("name")} />
        {err("name")}
      </label>
      <label htmlFor={id("email")} className="text-sm font-medium text-blue">
        Email <span className="font-normal text-slate">(never shown)</span>
        <input id={id("email")} name="email" type="email" autoComplete="email" required maxLength={120} className={`${field} h-12`} {...aria("email")} />
        {err("email")}
      </label>
      <label htmlFor={id("helped")} className="text-sm font-medium text-blue">
        How did Irma and John help?
        <select id={id("helped")} name="helped" required defaultValue="" className={`${field} select-chevron h-12 pr-9`} {...aria("helped")}>
          <option value="" disabled>
            Select
          </option>
          {HELPED.map((h) => (
            <option key={h}>{h}</option>
          ))}
        </select>
        {err("helped")}
      </label>
      <div className="grid grid-cols-[1fr_7rem] gap-3">
        <label htmlFor={id("area")} className="text-sm font-medium text-blue">
          Area <span className="font-normal text-slate">(optional)</span>
          <input id={id("area")} name="area" type="text" maxLength={80} placeholder="e.g. Boerne" className={`${field} h-12`} />
        </label>
        <label htmlFor={id("year")} className="text-sm font-medium text-blue">
          Year
          <input
            id={id("year")}
            name="year"
            type="text"
            inputMode="numeric"
            maxLength={4}
            placeholder="2025"
            className={`${field} h-12`}
            {...aria("year")}
          />
          {err("year")}
        </label>
      </div>
      <label htmlFor={id("message")} className="text-sm font-medium text-blue sm:col-span-2">
        Your experience
        <textarea
          id={id("message")}
          name="message"
          required
          rows={5}
          maxLength={2000}
          placeholder="What was it like working with Irma and John?"
          className={`${field} py-3 leading-relaxed`}
          {...aria("message")}
        />
        {err("message")}
      </label>
      <label className="flex items-start gap-3 text-[15px] leading-relaxed text-blue sm:col-span-2">
        <input name="publish" type="checkbox" value="yes" className="mt-1 h-5 w-5 shrink-0 accent-blue" />
        <span>
          You may share my words on the Get It Sold Realty website and marketing, with my first name and last initial.
        </span>
      </label>
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className={`${buttonStyles.primary} disabled:opacity-60`}>
          {status === "sending" ? "Sending…" : "Send my review"}
        </button>
        <p className="text-sm">It goes to Irma and John. Nothing is posted without your OK.</p>
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-error sm:col-span-2">
          {message}
        </p>
      )}
    </form>
  );
}
