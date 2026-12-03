import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink, Container, Eyebrow, Section } from "./ui";

/**
 * Down payment assistance programs for San Antonio buyers, checked against the
 * official sites in December 2026. No amounts or limits: they change, and the
 * lender confirms them.
 */

type Program = {
  scope: string;
  name: string;
  bestFor: string;
  facts: string[];
  href: string;
  source: string;
  icon: ReactNode;
};

const iconProps = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, "aria-hidden": true } as const;

const programs: Program[] = [
  {
    scope: "City of San Antonio",
    name: "Homeownership Incentive Program (HIP)",
    bestFor: "Buyers purchasing a home inside San Antonio city limits.",
    facts: [
      "Help with the down payment and closing costs",
      "Two income tiers: HIP 80 and HIP 120",
      "8-hour HUD-approved homebuyer class",
      "Your lender requests it for you",
    ],
    href: "https://www.sa.gov/Directory/Departments/NHSD/Housing-Support/Homeowner-Support/HIP",
    source: "sa.gov",
    icon: (
      <svg {...iconProps}>
        <path d="M4 21V9l8-5 8 5v12" />
        <path d="M9 21v-6h6v6M3 21h18" />
      </svg>
    ),
  },
  {
    scope: "Statewide · TSAHC",
    name: "Home Sweet Texas & Homes for Texas Heroes",
    bestFor: "Moderate-income buyers, and teachers, police, firefighters, EMS, veterans, and other heroes.",
    facts: [
      "Paired with a fixed-rate home loan",
      "Assistance as a grant or a forgivable second loan",
      "First-time and repeat buyers",
      "Through TSAHC-approved lenders",
    ],
    href: "https://www.tsahc.org/home-buyer-programs",
    source: "tsahc.org",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />
      </svg>
    ),
  },
  {
    scope: "Statewide · TDHCA",
    name: "My First Texas Home",
    bestFor: "First-time buyers: no home owned as a main residence in the past three years.",
    facts: [
      "30-year fixed-rate home loan",
      "Help with the down payment and closing costs",
      "Through participating lenders",
      "Owned before? My Choice Texas Home",
    ],
    href: "https://welcomehome.tdhca.texas.gov/programs",
    source: "tdhca.texas.gov",
    icon: (
      <svg {...iconProps}>
        <circle cx="8" cy="15" r="4" />
        <path d="M10.8 12.2L20 3M16 7l3 3M14 9l2 2" />
      </svg>
    ),
  },
];

const covers = [
  { title: "Down payment", body: "Money toward what you put down" },
  { title: "Closing costs", body: "Lender, title, and other fees at closing" },
  { title: "Fixed-rate loan", body: "A steady payment for the life of the loan" },
];

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden className="mt-0.5 shrink-0 text-red">
    <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.12" />
    <path d="M6 10.2l2.6 2.6L14 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function AssistancePrograms({ contactHref = "#contact" }: { contactHref?: string }) {
  return (
    <Section id="down-payment-assistance" className="border-t border-line">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[6fr_5fr] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Down payment assistance</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-4xl">Help with the down payment in San Antonio.</h2>
            <p className="mt-4 max-w-xl leading-relaxed">
              Many buyers don’t realize they may qualify for help. These programs are used through approved lenders, and
              each has its own income limits, price limits, and rules. Irma helps you find the ones that may fit.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-2 sm:gap-3" aria-label="What assistance can help with">
            {covers.map((c) => (
              <li key={c.title} className="rounded-lg bg-cloud px-3 py-4 sm:px-4">
                <p className="text-[15px] font-medium leading-snug text-blue">{c.title}</p>
                <p className="mt-1 text-xs leading-snug sm:text-[13px]">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {programs.map((p) => (
            <li
              key={p.name}
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-[border-color,box-shadow] duration-200 hover:border-blue/25 hover:shadow-[0_18px_40px_-20px_rgb(0_40_104/0.35)]"
            >
              <div className="border-b border-line bg-cloud px-7 pb-6 pt-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue text-white">{p.icon}</span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-blue ring-1 ring-line">{p.scope}</span>
                </div>
                <h3 className="mt-5 text-xl font-medium leading-snug lg:min-h-[2lh]">{p.name}</h3>
              </div>
              <div className="flex flex-1 flex-col px-7 py-6">
                <p className="text-sm font-medium text-red">Best for</p>
                <p className="mt-1 text-[15px] leading-relaxed text-blue">{p.bestFor}</p>
                <ul className="mt-5 flex-1 space-y-2.5 text-[15px] leading-snug">
                  {p.facts.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-blue/20 px-4 text-sm font-medium text-blue transition-colors group-hover:border-blue hover:bg-blue hover:text-white"
                >
                  Official details on {p.source}
                  <span aria-hidden>↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-4 lg:grid-cols-[7fr_5fr]">
          <div className="flex flex-col gap-5 rounded-xl bg-blue p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-xl font-medium text-white">Not sure which program fits?</p>
              <p className="mt-1.5 max-w-md leading-relaxed text-white/80">
                Irma helps you compare them and introduces lenders who work with them, in English or Spanish.
              </p>
            </div>
            <ButtonLink href={contactHref} variant="secondary" className="shrink-0 border-white! bg-white!">
              Ask Irma
            </ButtonLink>
          </div>
          <div className="rounded-xl border border-line p-7 text-[15px] leading-relaxed sm:p-8">
            <p className="font-medium text-blue">Veteran or service member?</p>
            <p className="mt-1.5">
              A VA loan may let you buy with no down payment.{" "}
              <Link href="/veterans" className="font-medium text-blue underline underline-offset-4">
                Veterans and military moves
              </Link>
            </p>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed">
          Programs, limits, and funding change often, so your lender confirms what’s available and what you qualify for.
          John and Irma don’t make loans, and you’re free to choose any lender.
        </p>
      </Container>
    </Section>
  );
}
