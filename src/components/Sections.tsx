import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Portrait } from "./AboutTeam";
import { ButtonLink, Container, Eyebrow, Section } from "./ui";
import { CONTACT_HREF, site } from "@/content/site";
import { getSearchPlace } from "@/content/searchPlaces";

/**
 * Shared section layouts for the specialty pages (seniors, veterans, land,
 * luxury, building and investing). Content lives in each page.
 */

// ---------- Icons ----------

/** Simple line icons, drawn on a 24px grid. */
export const ICONS = {
  home: "M4 11l8-6 8 6M6 10v10h12V10M10 20v-5h4v5",
  smallHome: "M5 12l7-5 7 5M7 11v8h10v-8",
  key: "M4 15a4 4 0 1 0 8 0 4 4 0 1 0-8 0M10.8 12.2L20 3M16 7l3 3M14 9l2 2",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  family: "M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 16c1-1 2-1.5 3-1.5 2.5 0 5 1.8 5 4.5",
  document: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  shield: "M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z",
  star: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z",
  plane: "M2 16l20-8-4 12-6-5-4 5v-6l-6-2z",
  video: "M3 7h12v10H3zM15 10l6-3v10l-6-3",
  dollar: "M12 3v18M16 7.5c0-1.9-1.8-3-4-3s-4 1.1-4 3 1.8 2.6 4 3 4 1.2 4 3.2-1.8 3-4 3-4-1.1-4-3",
  map: "M9 4l6 2 6-2v14l-6 2-6-2-6 2V6zM9 4v14M15 6v14",
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  road: "M8 3L4 21M16 3l4 18M12 5v3M12 11v3M12 17v3",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  tree: "M12 3l6 8h-3l4 6H5l4-6H6zM12 17v4",
  ruler: "M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2",
  wave: "M2 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0",
  layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  camera: "M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  lock: "M6 11h12v10H6zM8 11V7a4 4 0 1 1 8 0v4",
  sparkle: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6",
  handshake: "M3 12l4-4 4 2 3-2 7 5-4 4-3-2-2 2-3-1-2 2zM7 8l-4 4",
  hammer: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z",
  chart: "M4 20V4M4 20h16M8 15l3-4 3 2 5-6",
  search: "M11 17.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.3-4.3",
  pool: "M3 18c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M7 15V5a2 2 0 0 1 4 0M13 15V5a2 2 0 0 1 4 0M7 9h6",
  thermometer: "M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  wrench: "M21 7a5 5 0 0 1-6.6 4.7L6 20l-2-2 8.3-8.4A5 5 0 0 1 17 3l-3 3 1 3 3 1z",
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 22, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

export function Check({ light = false }: { light?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden className={`mt-0.5 shrink-0 ${light ? "text-red-light" : "text-red"}`}>
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity={light ? 0.25 : 0.12} />
      <path d="M6 10.2l2.6 2.6L14 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionHead({ eyebrow, headline, intro, center = false }: { eyebrow: string; headline: string; intro?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {center ? (
        <p className="mb-4 flex items-center justify-center gap-3 text-sm font-medium text-slate">
          <span aria-hidden className="h-px w-8 bg-red" />
          {eyebrow}
          <span aria-hidden className="h-px w-8 bg-red" />
        </p>
      ) : (
        <Eyebrow>{eyebrow}</Eyebrow>
      )}
      <h2 className="text-[1.75rem] font-medium leading-tight sm:text-[2.5rem]">{headline}</h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${center ? "mx-auto max-w-2xl" : ""}`}>{intro}</p>}
    </div>
  );
}

// ---------- Feature cards ----------

export type Feature = { title: string; body: string; icon: IconName };

/** Icon cards in a grid; the icon fills in on hover. */
export function FeatureCards({
  eyebrow,
  headline,
  intro,
  items,
  columns = 2,
  className = "",
}: {
  eyebrow: string;
  headline: string;
  intro?: ReactNode;
  items: Feature[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <Section className={className}>
      <Container>
        <SectionHead eyebrow={eyebrow} headline={headline} intro={intro} />
        <ul className={`mt-10 grid gap-4 ${cols}`}>
          {items.map((f) => (
            <li
              key={f.title}
              className="group flex flex-col rounded-xl border border-line bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-blue/25 hover:shadow-[0_18px_40px_-22px_rgb(0_40_104/0.35)] sm:p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue/[0.06] text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                <Icon name={f.icon} />
              </span>
              <h3 className="mt-5 text-xl font-medium">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{f.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

// ---------- Photo beside a numbered list ----------

export type Point = { title: string; body: string };

/** A photo on one side and numbered points on the other. */
export function SplitPoints({
  eyebrow,
  headline,
  intro,
  points,
  image,
  imageAlt,
  badge,
  reverse = false,
  className = "",
}: {
  eyebrow: string;
  headline: string;
  intro?: ReactNode;
  points: Point[];
  image: { src: string; width: number; height: number };
  imageAlt: string;
  badge?: { label: string; text: string };
  reverse?: boolean;
  className?: string;
}) {
  return (
    <Section className={className}>
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className={`relative ${reverse ? "lg:order-last" : ""}`}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image src={image.src} alt={imageAlt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          {badge && (
            <div className="absolute -bottom-6 left-4 right-4 rounded-xl bg-white p-5 shadow-[0_24px_50px_-24px_rgb(0_40_104/0.45)] ring-1 ring-line sm:left-6 sm:right-auto sm:max-w-xs">
              <p className="text-sm font-medium text-red">{badge.label}</p>
              <p className="mt-1 text-lg font-medium leading-snug text-blue">{badge.text}</p>
            </div>
          )}
        </div>
        <div className={badge ? "pt-6 lg:pt-0" : ""}>
          <SectionHead eyebrow={eyebrow} headline={headline} intro={intro} />
          <ol className="mt-8 space-y-5">
            {points.map((p, i) => (
              <li key={p.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-medium">{p.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

// ---------- Checklist ----------

export type ChecklistItem = { title: string; body: string };

/** A titled checklist in two columns, with an optional note card beside the heading. */
export function Checklist({
  eyebrow,
  headline,
  intro,
  items,
  aside,
  className = "",
}: {
  eyebrow: string;
  headline: string;
  intro?: ReactNode;
  items: ChecklistItem[];
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <Section className={className}>
      <Container className="grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow={eyebrow} headline={headline} intro={intro} />
          {aside && <div className="mt-8">{aside}</div>}
        </div>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {items.map((it) => (
            <li key={it.title} className="flex gap-3 bg-white p-6">
              <Check />
              <div>
                <h3 className="font-medium text-blue">{it.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed">{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

// ---------- Options side by side ----------

export type Option = { label: string; title: string; body: string; good: string[]; consider: string[]; icon: IconName };

/** Two or three choices compared: what each is good for and what to weigh. */
export function CompareOptions({
  eyebrow,
  headline,
  intro,
  options,
  note,
  className = "",
}: {
  eyebrow: string;
  headline: string;
  intro?: ReactNode;
  options: Option[];
  note?: ReactNode;
  className?: string;
}) {
  return (
    <Section className={className}>
      <Container>
        <SectionHead eyebrow={eyebrow} headline={headline} intro={intro} center />
        <ul className={`mt-12 grid gap-5 ${options.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
          {options.map((o) => (
            <li key={o.title} className="flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line">
              <div className="border-b border-line bg-cloud px-7 py-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue text-white">
                    <Icon name={o.icon} />
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-blue ring-1 ring-line">{o.label}</span>
                </div>
                <h3 className="mt-4 text-xl font-medium">{o.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed">{o.body}</p>
              </div>
              <div className="grid flex-1 gap-5 px-7 py-6">
                <div>
                  <p className="text-sm font-medium text-blue">Works well when</p>
                  <ul className="mt-2.5 space-y-2 text-[15px] leading-snug">
                    {o.good.map((g) => (
                      <li key={g} className="flex gap-2.5">
                        <Check />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue">Things to weigh</p>
                  <ul className="mt-2.5 space-y-2 text-[15px] leading-snug">
                    {o.consider.map((c) => (
                      <li key={c} className="flex gap-2.5">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate/50" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>
        {note && <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed">{note}</p>}
      </Container>
    </Section>
  );
}

// ---------- Ask John or Irma ----------

/** A blue band introducing the team member best placed to help, with their portrait. */
export function ExpertCallout({
  who,
  eyebrow,
  headline,
  body,
  points,
  cta = "Talk to us",
}: {
  who: "john" | "irma" | "both";
  eyebrow: string;
  headline: string;
  body: ReactNode;
  points?: string[];
  cta?: string;
}) {
  const people = who === "both" ? (["john", "irma"] as const) : ([who] as const);
  return (
    <section className="relative isolate overflow-hidden bg-blue py-16 text-white lg:py-20">
      <div aria-hidden className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-white/[0.04]" />
      <Container className="grid gap-10 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-12">
        <div className="flex -space-x-4">
          {people.map((p) => (
            <Portrait key={p} who={p} size={112} className="ring-4 ring-blue" />
          ))}
        </div>
        <div>
          <p className="mb-3 flex items-center gap-3 text-sm font-medium text-white/80">
            <span aria-hidden className="h-px w-8 bg-red-light" />
            {eyebrow}
          </p>
          <h2 className="max-w-2xl text-[1.75rem] font-medium leading-tight text-white sm:text-4xl">{headline}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/80">{body}</p>
          {points && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {points.map((p) => (
                <li key={p} className="rounded-full border border-white/25 px-3.5 py-1.5 text-sm font-medium text-white">
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <ButtonLink href={CONTACT_HREF} variant="inverse">
            {cta}
          </ButtonLink>
          <a
            href={site.contact.phoneHref}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/30 px-5 text-[15px] font-medium text-white hover:bg-white/10"
          >
            {site.contact.phoneDisplay}
          </a>
        </div>
      </Container>
    </section>
  );
}

// ---------- Areas ----------

/** Area cards linking to each area's homes-for-sale page. */
export function AreaLinks({
  eyebrow,
  headline,
  intro,
  areas,
  className = "",
}: {
  eyebrow: string;
  headline: string;
  intro?: ReactNode;
  areas: { slug: string; note: string }[];
  className?: string;
}) {
  return (
    <Section className={className}>
      <Container>
        <SectionHead eyebrow={eyebrow} headline={headline} intro={intro} />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => {
            const place = getSearchPlace(a.slug);
            if (!place) return null;
            return (
              <li key={a.slug}>
                <Link
                  href={`/homes-for-sale/${place.slug}`}
                  className="group flex h-full items-start gap-4 rounded-xl border border-line bg-white p-5 transition-colors hover:border-blue"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cloud text-red">
                    <Icon name="pin" size={20} />
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center justify-between gap-2 font-medium text-blue">
                      {place.name}
                      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                    <span className="mt-1 block text-[14px] leading-snug">{a.note}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

// ---------- Official resources ----------

export type Resource = { title: string; body: string; href: string; source: string };

/** Cards linking to official sources (government programs, rules). */
export function Resources({
  eyebrow,
  headline,
  intro,
  items,
  note,
  className = "",
}: {
  eyebrow: string;
  headline: string;
  intro?: ReactNode;
  items: Resource[];
  note?: ReactNode;
  className?: string;
}) {
  return (
    <Section className={className}>
      <Container>
        <SectionHead eyebrow={eyebrow} headline={headline} intro={intro} />
        <ul className={`mt-10 grid gap-4 ${items.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
          {items.map((r) => (
            <li key={r.title} className="flex flex-col rounded-xl border border-line bg-white p-7">
              <span className="w-fit rounded-full bg-cloud px-3 py-1 text-xs font-medium text-blue">{r.source}</span>
              <h3 className="mt-4 text-xl font-medium">{r.title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed">{r.body}</p>
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-blue/20 px-4 text-sm font-medium text-blue transition-colors hover:border-blue hover:bg-blue hover:text-white"
              >
                Official details on {r.source}
                <span aria-hidden>↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        {note && <p className="mt-6 max-w-3xl text-sm leading-relaxed">{note}</p>}
      </Container>
    </Section>
  );
}

// ---------- Numbers band ----------

/** The team's track record on a blue band. */
export function TrackRecord() {
  const stats = [...site.stats, { value: site.zillow.rating, label: `Zillow rating, ${site.zillow.reviewCount} reviews` }];
  return (
    <section aria-label="Our track record" className="bg-blue">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse gap-1 border-white/15 py-8 lg:py-10 ${i % 2 === 1 ? "border-l pl-6 lg:pl-10" : "pr-6 lg:pr-10"} ${
                i >= 2 ? "border-t lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l lg:pl-10" : ""}`}
            >
              <dt className="text-[15px] text-white/70">{s.label}</dt>
              <dd className="text-4xl font-medium tracking-[-0.03em] text-white sm:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
