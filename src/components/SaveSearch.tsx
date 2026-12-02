"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/track";
import { site } from "@/content/site";
import { buttonStyles } from "./ui";

const inputClass =
  "block h-12 w-full rounded-md border border-line bg-white px-3.5 text-base text-blue placeholder:text-slate/60 focus:border-blue focus:outline-none aria-[invalid=true]:border-error";

/** Lets a visitor ask for email alerts for the current search. Each request reaches Irma and John as a lead. */
export function SaveSearch({ summary, place }: { summary: string; place?: string }) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const startedAt = useRef(0);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, query: window.location.search.slice(1), place, startedAt: startedAt.current }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        trackEvent("generate_lead", { form: "search_alert" });
        return setStatus("done");
      }
      setErrors(json.errors ?? {});
      setMessage(json.message ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setMessage("We couldn’t reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="mt-10 rounded-lg bg-blue p-6 text-white sm:p-8">
        <p className="text-xl font-medium text-white">You’re all set.</p>
        <p className="mt-2 text-white/80">
          Irma and John have your search and will send you new listings that match. Questions? Call{" "}
          <a href={site.contact.phoneHref} className="font-medium text-white underline underline-offset-4">
            {site.contact.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10 rounded-lg border border-line p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-medium">Get new listings by email</p>
          <p className="mt-1 text-[15px]">For this search: {summary}</p>
        </div>
        {!open && (
          <button
            type="button"
            onClick={() => {
              startedAt.current = Date.now();
              setOpen(true);
            }}
            className={`${buttonStyles.primary} shrink-0`}
          >
            Email me new listings
          </button>
        )}
      </div>

      {open && (
        <form onSubmit={submit} noValidate className="mt-6 grid gap-4 sm:grid-cols-3">
          {(["name", "email", "phone"] as const).map((f) => (
            <label key={f} htmlFor={`${uid}-${f}`} className="text-sm font-medium text-blue">
              {f === "name" ? "Name" : f === "email" ? "Email" : "Phone (optional)"}
              <input
                id={`${uid}-${f}`}
                name={f}
                type={f === "email" ? "email" : f === "phone" ? "tel" : "text"}
                autoComplete={f === "name" ? "name" : f === "email" ? "email" : "tel"}
                required={f !== "phone"}
                maxLength={120}
                aria-invalid={Boolean(errors[f])}
                aria-describedby={errors[f] ? `${uid}-${f}-error` : undefined}
                className={`${inputClass} mt-1.5`}
              />
              {errors[f] && (
                <span id={`${uid}-${f}-error`} className="mt-1 block text-sm font-normal text-error">
                  {errors[f]}
                </span>
              )}
            </label>
          ))}
          <div aria-hidden className="absolute -left-[9999px]">
            <label>
              Website
              <input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </label>
          </div>
          <div className="flex flex-col gap-3 sm:col-span-3 sm:flex-row sm:items-center">
            <button type="submit" disabled={status === "sending"} className={`${buttonStyles.primary} disabled:opacity-60`}>
              {status === "sending" ? "Sending…" : "Send me alerts"}
            </button>
            <p className="text-sm">Irma and John will email you matching homes. No spam, and you can stop anytime.</p>
          </div>
          {status === "error" && (
            <p role="alert" className="text-sm text-error sm:col-span-3">
              {message}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
