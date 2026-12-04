import Image from "next/image";
import type { ReactNode } from "react";
import { CONTACT_HREF, site } from "@/content/site";
import { ButtonLink, Container, Eyebrow, Section } from "./ui";

/**
 * Irma's profile and John and Irma's complementary skills, for the About page.
 * From John's notes (December 2026). Portraits are cropped from the team photo.
 */

export const IRMA_YEARS = "20";
export const TEAM_YEARS = "40+";

const PORTRAITS = {
  irma: { src: "/images/irma-portrait.jpg", width: 330, height: 330 },
  john: { src: "/images/john-portrait.jpg", width: 320, height: 320 },
};

const icon = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const IRMA_STRENGTHS: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "A hands-on home search",
    body: "Irma checks the market several times a day for new listings, price drops, and new opportunities, instead of relying only on automated alerts. The goal isn’t just a house, but the right home for your needs, lifestyle, and budget.",
    icon: (
      <svg {...icon}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M20 20l-4.3-4.3" />
      </svg>
    ),
  },
  {
    title: "First-time buyers",
    body: "Irma connects buyers early with trusted lenders who can explain loan options, what it takes to qualify, and down payment assistance programs, so you understand what you can afford and feel ready.",
    icon: (
      <svg {...icon}>
        <circle cx="8" cy="15" r="4" />
        <path d="M10.8 12.2L20 3M16 7l3 3M14 9l2 2" />
      </svg>
    ),
  },
  {
    title: "Presentation that sells",
    body: "Good marketing starts with how a home looks. Irma uses traditional and virtual staging to show off a home’s best features and help buyers picture themselves living there.",
    icon: (
      <svg {...icon}>
        <path d="M4 20V10l8-6 8 6v10z" />
        <path d="M12 11l1 2.2 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" />
      </svg>
    ),
  },
  {
    title: "From contract to closing",
    body: "Irma works with inspectors, lenders, and title companies to keep the deal moving. As an active loan signing agent, she knows closing documents well, which helps her spot problems early.",
    icon: (
      <svg {...icon}>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V3h6v1M9 12l2 2 4-4M9 17h6" />
      </svg>
    ),
  },
];

const IRMA_GLANCE = [
  "Buyer and seller representation",
  "First-time homebuyer guidance",
  "Daily, hands-on property searches",
  "Trusted lender relationships",
  "Down payment assistance referrals",
  "Traditional and virtual home staging",
  "Home marketing",
  "Inspection and transaction coordination",
  "Active loan signing agent",
];

const TEAM = [
  {
    key: "irma" as const,
    name: "Irma Nelson",
    role: "Real Estate Agent · Bilingual",
    focus: "Finding opportunities",
    line: "Finds the right home and keeps every step moving.",
    skills: [
      "Property discovery",
      "Buyer education",
      "Financing connections",
      "Home presentation",
      "Bilingual service",
      "Transaction coordination",
      "Client relationships",
    ],
  },
  {
    key: "john" as const,
    name: "John Nelson",
    role: "Broker/Owner · Marine Corps veteran",
    focus: "Protecting your investment",
    line: "Makes sure the home, and the deal, are sound.",
    skills: [
      "Broker expertise",
      "Construction knowledge",
      "Property evaluation",
      "Contract negotiation",
      "Investment analysis",
      "Remodeling experience",
      "Problem-solving",
    ],
  },
];

export function Portrait({ who, size, className = "" }: { who: keyof typeof PORTRAITS; size: number; className?: string }) {
  const p = PORTRAITS[who];
  return (
    <Image
      src={p.src}
      alt={who === "irma" ? "Irma Nelson" : "John Nelson"}
      width={p.width}
      height={p.height}
      sizes={`${size}px`}
      className={`shrink-0 rounded-full object-cover ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

const Check = ({ light = false }: { light?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden className={`mt-0.5 shrink-0 ${light ? "text-red-light" : "text-red"}`}>
    <circle cx="10" cy="10" r="9" fill="currentColor" opacity={light ? 0.25 : 0.12} />
    <path d="M6 10.2l2.6 2.6L14 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type Profile = {
  id: string;
  who: keyof typeof PORTRAITS;
  first: string;
  eyebrow: string;
  headline: string;
  intro: ReactNode;
  strengths: { title: string; body: string; icon: ReactNode }[];
  title: string;
  pill: { label: ReactNode; icon: string };
  stats: [{ value: string; label: string }, { value: string; label: string }];
  glance: string[];
  phone: { display: string; href: string };
  note?: string;
};

const IRMA: Profile = {
  id: "irma",
  who: "irma",
  first: "Irma",
  eyebrow: "Meet Irma",
  headline: "Finding the right home. Creating opportunities.",
  intro: (
    <>
      Irma Nelson has spent {IRMA_YEARS} years helping people buy and sell homes in San Antonio and the Hill Country,
      whether that’s a first home, a next home, downsizing for retirement, or selling a property they’ve owned for years.
      She’s an experienced agent in her own right, with her own expertise and professional relationships.
    </>
  ),
  strengths: IRMA_STRENGTHS,
  title: "Real Estate Agent · Buyer & Seller Specialist",
  pill: { label: <>English &amp; <span lang="es">Español</span></>, icon: "M4 5h16v11H9l-5 4z" },
  stats: [
    { value: IRMA_YEARS, label: "years in real estate" },
    { value: TEAM_YEARS, label: "years combined with John" },
  ],
  glance: IRMA_GLANCE,
  phone: { display: site.contact.irmaPhoneDisplay, href: site.contact.irmaPhoneHref },
};

const JOHN: Profile = {
  id: "john",
  who: "john",
  first: "John",
  eyebrow: "Meet John",
  headline: "Experience beyond the contract. Protecting your investment.",
  intro: (
    <>
      John Nelson is the broker/owner of Get It Sold Realty, a United States Marine Corps veteran, and an experienced
      real estate investor, homebuilder, and renovation professional. He brings a builder’s and an investor’s eye to every
      home, so you see both the opportunities and the potential problems before you commit.
    </>
  ),
  strengths: [
    {
      title: "A builder’s eye",
      body: "John knows what goes into building a home, so he looks past fresh paint to the roof, foundation, drainage, and systems, and points out what deserves a closer look from your inspector.",
      icon: (
        <svg {...icon}>
          <path d="M3 21h18M5 21V10l7-5 7 5v11" />
          <path d="M9 21v-5h6v5M10 11h4" />
        </svg>
      ),
    },
    {
      title: "Renovation and remodeling",
      body: "Updating before you sell, or buying a home that needs work? John’s renovation experience helps you weigh what repairs really cost and which updates are worth doing.",
      icon: (
        <svg {...icon}>
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />
        </svg>
      ),
    },
    {
      title: "Investment analysis",
      body: "From rental homes to land and acreage, John helps investors run the numbers and judge a property’s real potential, not just its price.",
      icon: (
        <svg {...icon}>
          <path d="M4 20V4M4 20h16" />
          <path d="M8 15l3-4 3 2 5-6" />
        </svg>
      ),
    },
    {
      title: "Contracts and negotiation",
      body: "As broker/owner, John oversees every contract and negotiates with one goal: protecting your money, your timeline, and what matters to you.",
      icon: (
        <svg {...icon}>
          <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
    },
  ],
  title: "Broker/Owner · Get It Sold Realty",
  pill: { label: "U.S. Marine Corps veteran", icon: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" },
  stats: [
    { value: "USMC", label: "Marine Corps veteran" },
    { value: TEAM_YEARS, label: "years combined with Irma" },
  ],
  glance: [
    "Broker/Owner of Get It Sold Realty",
    "Veteran-owned brokerage",
    "Homebuilder",
    "Real estate investor",
    "Renovation and remodeling",
    "Property condition evaluation",
    "Contract negotiation",
    "Investment property and land",
    "Community outreach and recovery ministry",
  ],
  phone: { display: site.contact.phoneDisplay, href: site.contact.phoneHref },
  note: `Texas license #${site.brokerage.license}`,
};

/** A team member's story and strengths beside a profile card. `reverse` puts the card first on wide screens. */
function PersonProfile({ p, reverse = false, className = "" }: { p: Profile; reverse?: boolean; className?: string }) {
  return (
    <Section id={p.id} className={className}>
      <Container className={`grid gap-12 lg:gap-14 ${reverse ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]"}`}>
        <div className={reverse ? "lg:order-last" : ""}>
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <h2 className="text-[1.75rem] font-medium leading-tight sm:text-[2.75rem]">{p.headline}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">{p.intro}</p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {p.strengths.map((s, i) => (
              <li
                key={s.title}
                className="group relative flex flex-col rounded-xl border border-line bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-blue/25 hover:shadow-[0_18px_40px_-22px_rgb(0_40_104/0.35)] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue/[0.06] text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                    {s.icon}
                  </span>
                  <span aria-hidden className="text-sm font-medium tabular-nums text-slate/40">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside aria-label={`${p.first} at a glance`} className="self-start lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-30px_rgb(0_40_104/0.45)] ring-1 ring-line">
            <div className="relative bg-blue px-7 pb-7 pt-8 text-white">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-red" />
              <div className="flex items-center gap-5">
                <Portrait who={p.who} size={96} className="ring-4 ring-white/90" />
                <div>
                  <p className="text-sm text-white/70">{p.first} at a glance</p>
                  <p className="mt-0.5 text-2xl font-medium text-white">{p.first} Nelson</p>
                  <p className="mt-1 text-[13px] leading-snug text-white/75">{p.title}</p>
                </div>
              </div>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
                  <path d={p.pill.icon} />
                </svg>
                {p.pill.label}
              </p>
            </div>

            <dl className="grid grid-cols-2 divide-x divide-line border-b border-line">
              {p.stats.map((st) => (
                <div key={st.label} className="flex flex-col-reverse px-7 py-5">
                  <dt className="mt-1 text-[13px] leading-snug">{st.label}</dt>
                  <dd className="text-4xl font-medium leading-none tracking-[-0.03em] text-blue">{st.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="space-y-2.5 px-7 py-6 text-[15px] text-blue">
              {p.glance.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check />
                  {item}
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-7 py-5">
              <ButtonLink href={CONTACT_HREF} className="w-full">
                Talk to {p.first}
              </ButtonLink>
              <p className="mt-3 text-center text-sm">
                or call {p.first} at{" "}
                <a href={p.phone.href} className="font-medium text-blue underline-offset-4 hover:underline">
                  {p.phone.display}
                </a>
              </p>
              {p.note && <p className="mt-2 text-center text-xs text-slate">{p.note}</p>}
            </div>
          </div>
        </aside>
      </Container>
    </Section>
  );
}

/** "Meet Irma": her story and strengths, profile card on the right. */
export function IrmaProfile() {
  return <PersonProfile p={IRMA} className="border-t border-line" />;
}

/** "Meet John": the same layout mirrored, profile card on the left. */
export function JohnProfile() {
  return <PersonProfile p={JOHN} reverse className="border-t border-line" />;
}

/** John and Irma side by side, joined by the team's combined years. */
export function TeamSkills() {
  return (
    <Section className="relative isolate overflow-hidden bg-cloud">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 flex items-center justify-center gap-3 text-sm font-medium text-slate">
            <span aria-hidden className="h-px w-8 bg-red" />
            The Nelson Team
            <span aria-hidden className="h-px w-8 bg-red" />
          </p>
          <h2 className="text-[1.75rem] font-medium leading-tight sm:text-[2.75rem]">
            Two professionals. {TEAM_YEARS} years of experience. One commitment to you.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">
            You don’t get two agents doing the same job. You get two experienced professionals with skills that fit
            together.
          </p>
        </div>

        <div className="relative mt-14 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-0">
          {TEAM.map((p, i) => (
            <div key={p.key} className="contents">
              {i === 1 && (
                // The link between the two cards
                <div aria-hidden className="relative flex items-center justify-center lg:w-28">
                  <span className="absolute inset-x-0 top-1/2 hidden h-px bg-red/40 lg:block" />
                  <span className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full bg-blue text-white shadow-[0_12px_30px_-12px_rgb(0_40_104/0.6)] ring-8 ring-cloud">
                    <span className="text-2xl font-semibold leading-none">{TEAM_YEARS}</span>
                    <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-white/75">years</span>
                  </span>
                </div>
              )}
              <article className="flex flex-col rounded-2xl bg-white p-7 shadow-[0_1px_2px_rgb(0_40_104/0.06)] ring-1 ring-line sm:p-9">
                <div className="flex items-center gap-4">
                  <Portrait who={p.key} size={72} className="ring-4 ring-cloud" />
                  <div>
                    <p className="text-lg font-medium text-blue">{p.name}</p>
                    <p className="text-[13px]">{p.role}</p>
                  </div>
                </div>
                <p className="mt-7 text-sm font-medium uppercase tracking-[0.14em] text-red">Focus</p>
                <h3 className="mt-1.5 text-[1.75rem] font-medium leading-tight sm:text-3xl">{p.focus}</h3>
                <p className="mt-2 leading-relaxed">{p.line}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line bg-cloud/60 px-3.5 py-1.5 text-[14px] font-medium text-blue"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
