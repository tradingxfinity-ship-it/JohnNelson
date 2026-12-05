import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";
import { HeroSearch } from "@/components/HeroSearch";
import { InquirySection } from "@/components/InquirySection";
import { Listings } from "@/components/Listings";
import { SalesMap } from "@/components/SalesMap";
import { SoldGallery } from "@/components/SoldGallery";
import { SpanishCallout } from "@/components/SpanishCallout";
import { Photo } from "@/components/Photo";
import { Portrait } from "@/components/AboutTeam";
import { Icon, type IconName } from "@/components/Sections";
import { Reviews } from "@/components/Reviews";
import { StatsStrip } from "@/components/StatsStrip";
import { ArrowLink, ButtonLink, Container, Eyebrow, Section } from "@/components/ui";
import { pillars } from "@/content/services";
import { CONTACT_HREF, site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `San Antonio Real Estate Agents | ${site.name}` },
  description:
    "The Nelson Team at Get It Sold Realty: John and Irma Nelson help San Antonio families buy, sell, build, invest, and move through life's transitions with confidence.",
  alternates: { canonical: "/" },
};

const differentiators: { title: string; body: string; icon: IconName }[] = [
  {
    icon: "shield",
    title: "Veteran-owned",
    body: "John is a United States Marine Corps veteran. Integrity and accountability guide how we work.",
  },
  {
    icon: "hammer",
    title: "A builder’s eye",
    body: "Hands-on experience building, renovating, and investing in property, so you understand a home’s condition and potential.",
  },
  {
    icon: "family",
    title: "A husband-and-wife team",
    body: "You work with John and Irma directly, with personal attention from the first call to closing.",
  },
  {
    icon: "heart",
    title: "Help through life’s transitions",
    body: "Downsizing, inherited homes, and helping parents move, handled with patience and without pressure.",
  },
];

const militaryPoints: { title: string; body: string; icon: IconName }[] = [
  {
    icon: "plane",
    title: "Relocation",
    body: "Orders to San Antonio, or leaving it? Get help understanding the area and planning your move from wherever you are now.",
  },
  {
    icon: "calendar",
    title: "Move-in timelines",
    body: "Plan your search around report dates and moving windows so you can settle in when you need to.",
  },
  {
    icon: "map",
    title: "Finding the right area",
    body: "Compare neighborhoods across the San Antonio area for your commute, your budget, and your family.",
  },
];

/** Photo and icon for each service pillar, in the same order as `pillars`. */
const PILLAR_LOOKS: { image: string; icon: IconName }[] = [
  { image: "/images/portfolio/26.webp", icon: "key" },
  { image: "/images/portfolio/28.webp", icon: "heart" },
  { image: "/images/portfolio/24.webp", icon: "hammer" },
  { image: "/images/portfolio/11.webp", icon: "chart" },
  { image: "/images/portfolio/01.webp", icon: "star" },
];

const TRANSITIONS: { title: string; body: string; icon: IconName }[] = [
  { title: "Downsizing", body: "Right-size without losing what matters.", icon: "smallHome" },
  { title: "Aging in place", body: "Make the home work for the years ahead.", icon: "home" },
  { title: "Inherited homes", body: "Options for a home you didn’t plan to own.", icon: "document" },
  { title: "Helping a parent move", body: "Support for the whole family’s decision.", icon: "family" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="pb-16 pt-10 lg:pb-24 lg:pt-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-14">
            <div>
              <Eyebrow>{site.hero.eyebrow}</Eyebrow>
              <h1 className="text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[4.5rem] xl:text-[5rem]">
                {site.hero.heading}
              </h1>
              {/* Experience front and center */}
              <ul className="mt-7 flex flex-wrap items-stretch gap-2.5" aria-label="Experience">
                <li className="flex items-center gap-3 rounded-2xl bg-blue py-2.5 pl-3 pr-5 text-white">
                  <span className="text-3xl font-semibold leading-none tracking-[-0.03em] text-white sm:text-4xl">40+</span>
                  <span className="text-[13px] leading-tight text-white/80">
                    years of combined
                    <br />
                    experience
                  </span>
                </li>
                <li className="flex items-center gap-2.5 rounded-2xl bg-cloud px-4 py-2.5 text-blue ring-1 ring-line">
                  <span className="text-2xl font-semibold leading-none tracking-[-0.03em]">{site.stats[0].value}</span>
                  <span className="text-[13px] leading-tight">{site.stats[0].label}</span>
                </li>
                <li className="flex items-center gap-2.5 rounded-2xl bg-cloud px-4 py-2.5 text-blue ring-1 ring-line">
                  <span className="text-2xl font-semibold leading-none tracking-[-0.03em]">{site.zillow.rating}</span>
                  <span className="text-[13px] leading-tight">
                    <span aria-hidden className="block text-red">
                      ★★★★★
                    </span>
                    on Zillow
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xl leading-relaxed sm:text-2xl sm:leading-snug">{site.hero.body}</p>
              <HeroSearch />
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <ButtonLink href="/sell#contact" className="min-h-14 text-base sm:text-lg">
                  What’s my home worth?
                </ButtonLink>
                <ButtonLink href={CONTACT_HREF} variant="secondary" className="min-h-14 text-base sm:text-lg">
                  Schedule a consultation
                </ButtonLink>
              </div>
            </div>
          </div>

          <HeroCarousel />
        </Container>
      </section>

      <StatsStrip />

      {/* Services */}
      <Section className="py-16! lg:py-20!">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Our services</Eyebrow>
              <h2 className="text-[1.75rem] font-medium leading-tight sm:text-3xl lg:text-[2.125rem]">How can we help?</h2>
              <p className="mt-3 text-base leading-relaxed sm:text-[17px]">
                Buying, selling, renting, building, or investing: one team for every kind of move.
              </p>
            </div>
            <ArrowLink href={CONTACT_HREF} className="shrink-0 text-[15px]">
              Not sure where to start? Talk to us
            </ArrowLink>
          </div>

          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => {
              const look = PILLAR_LOOKS[i];
              if (i === 0) {
                return (
                  <li key={p.title} className="group relative isolate flex min-h-[340px] overflow-hidden rounded-2xl md:col-span-2">
                    <Image
                      src={look.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 800px, 100vw"
                      className="-z-20 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-blue via-blue/70 to-blue/10 lg:bg-gradient-to-r lg:from-blue lg:via-blue/75 lg:to-transparent" />
                    <div className="mt-auto max-w-md p-6 text-white sm:p-8 lg:my-auto">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red text-white">
                        <Icon name={look.icon} />
                      </span>
                      <h3 className="mt-4 text-2xl font-medium leading-tight text-white">{p.title}</h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-white/85">{p.body}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {p.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-medium text-blue transition-colors hover:bg-cloud"
                            >
                              {l.label} <span aria-hidden>→</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }
              return (
                <li
                  key={p.title}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-shadow duration-200 hover:shadow-[0_24px_50px_-28px_rgb(0_40_104/0.45)]"
                >
                  <div className="relative aspect-[2/1] overflow-hidden">
                    <Image
                      src={look.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium tabular-nums text-blue">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="relative flex flex-1 flex-col px-6 pb-6 pt-9">
                    <span className="absolute -top-6 left-6 flex h-12 w-12 items-center justify-center rounded-full bg-blue text-white ring-4 ring-white">
                      <Icon name={look.icon} />
                    </span>
                    <h3 className="text-lg font-medium leading-snug">{p.title}</h3>
                    <p className="mt-1.5 flex-1 text-[14px] leading-relaxed">{p.body}</p>
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                      {p.links.map((l) => (
                        <ArrowLink key={l.href} href={l.href} className="text-sm">
                          {l.label}
                        </ArrowLink>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* Meet John and Irma */}
      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <Photo
            image={site.images.team}
            fallbackAlt=""
            shape="archRight"
            caption="John and Irma Nelson"
            sizes="(min-width: 1248px) 560px, (min-width: 1024px) 45vw, 100vw"
            className="aspect-[5/4] w-full lg:order-last"
          />
          <div>
            <Eyebrow>Meet the Nelson Team</Eyebrow>
            <h2 className="text-3xl font-medium leading-tight sm:text-[2.75rem]">
              Two professionals. 40+ years of experience. One commitment to you.
            </h2>
            <p className="mt-6 text-lg leading-relaxed">
              We’re John and Irma Nelson, a husband-and-wife real estate team serving San Antonio and the Hill Country.
              John brings a broker’s, builder’s, and investor’s eye for protecting your investment. Irma brings 20 years of
              finding the right homes, guiding first-time buyers, and staging homes to sell, in English or Spanish.
            </p>
            <p className="mt-4 leading-relaxed">Our philosophy is simple: real estate is about people, not just properties.</p>
            <ArrowLink href="/about" className="mt-8">
              Meet John and Irma
            </ArrowLink>
          </div>
        </Container>
      </Section>

      <SpanishCallout />

      {/* Why work with us */}
      <section className="relative isolate overflow-hidden bg-blue py-16 text-white lg:py-20">
        <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-white/[0.04]" />
        <div aria-hidden className="absolute -bottom-48 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-red/10" />
        <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-3 text-sm font-medium text-white/80">
              <span aria-hidden className="h-px w-8 bg-red-light" />
              Why the Nelson Team
            </p>
            <h2 className="text-[1.75rem] font-medium leading-tight text-white sm:text-3xl lg:text-[2.125rem]">
              Experience beyond the real estate contract.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/80 sm:text-[17px]">
              Buying or selling is a big financial decision. It helps to work with people who understand how homes are
              built, what repairs really cost, and what makes a property a good investment.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                <Portrait who="john" size={56} className="ring-4 ring-blue" />
                <Portrait who="irma" size={56} className="ring-4 ring-blue" />
              </div>
              <p className="text-sm leading-snug text-white/80">
                <span className="block font-medium text-white">John &amp; Irma Nelson</span>
                40+ years of combined experience
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/about" variant="inverse">
                Meet John and Irma
              </ButtonLink>
              <ButtonLink
                href="/building-investing"
                variant="secondary"
                className="border-white/40! bg-transparent! text-white! hover:bg-white/10!"
              >
                Building &amp; investing
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {differentiators.map((d) => (
              <li
                key={d.title}
                className="group rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 transition-colors hover:bg-white/[0.1] sm:p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-light/15 text-red-light transition-colors group-hover:bg-red group-hover:text-white">
                  <Icon name={d.icon} />
                </span>
                <h3 className="mt-4 text-base font-medium text-white">{d.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-white/75">{d.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Listings />

      {/* Senior living and life transitions */}
      <Section className="bg-cloud py-16! lg:py-20!">
        <Container className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-16">
          <div className="relative">
            <Photo
              image={site.images.transitions}
              fallbackAlt="A single-story family home"
              shape="archRight"
              sizes="(min-width: 1024px) 480px, 100vw"
              className="aspect-[4/3] w-full"
            />
            <div className="absolute -bottom-5 left-4 right-4 rounded-xl bg-white p-4 shadow-[0_24px_50px_-24px_rgb(0_40_104/0.45)] ring-1 ring-line sm:left-auto sm:right-6 sm:max-w-xs lg:-right-8">
              <p className="text-sm font-medium text-red">Our promise</p>
              <p className="mt-0.5 text-base font-medium leading-snug text-blue">Clear options. No pressure. Your pace.</p>
            </div>
          </div>
          <div className="pt-6 lg:pt-0">
            <Eyebrow>Senior living &amp; life transitions</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-3xl lg:text-[2.125rem]">Help with the moves that matter most.</h2>
            <p className="mt-4 text-base leading-relaxed sm:text-[17px]">
              Preparing to retire, moving to a smaller home, managing an inherited property, or helping a parent move:
              these decisions are emotional as well as financial. We explain your options and help you decide.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {TRANSITIONS.map((t) => (
                <li key={t.title} className="flex gap-3 rounded-xl bg-white p-3.5 ring-1 ring-line">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue/[0.06] text-blue">
                    <Icon name={t.icon} size={18} />
                  </span>
                  <span>
                    <span className="block text-[15px] font-medium text-blue">{t.title}</span>
                    <span className="mt-0.5 block text-[13px] leading-snug">{t.body}</span>
                  </span>
                </li>
              ))}
            </ul>
            <ButtonLink href="/senior-transitions" variant="secondary" className="mt-6 min-h-11!">
              How we help with life transitions
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <SalesMap />

      <SoldGallery />

      {/* Military families and veterans */}
      <Section className="bg-cloud py-16! lg:py-20!">
        <Container className="grid gap-12 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>Military families and veterans</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-3xl lg:text-[2.125rem]">
              Real estate guidance for military families and veterans.
            </h2>
            <p className="mt-4 text-base leading-relaxed sm:text-[17px]">
              Get It Sold Realty is veteran-owned: John is a United States Marine Corps veteran. John and Irma help
              service members, veterans, and their families buy, sell, or rent with a clear plan for the move ahead.
            </p>
            <ul className="mt-6 space-y-2.5">
              {militaryPoints.map((p) => (
                <li key={p.title} className="flex gap-3 rounded-xl bg-white p-3.5 ring-1 ring-line">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue text-white">
                    <Icon name={p.icon} size={18} />
                  </span>
                  <span>
                    <span className="block text-[15px] font-medium text-blue">{p.title}</span>
                    <span className="mt-0.5 block text-[13px] leading-snug">{p.body}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/veterans" className="min-h-11!">Veterans &amp; military families</ButtonLink>
              <ButtonLink href="/buy#contact" variant="secondary" className="min-h-11!">
                Plan my move
              </ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/portfolio/29.webp"
                alt="Two-story brick home with a two-car garage in San Antonio"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-4 right-4 rounded-xl bg-white p-4 shadow-[0_24px_50px_-24px_rgb(0_40_104/0.45)] ring-1 ring-line sm:left-5 sm:right-auto sm:max-w-xs">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red text-white">
                  <Icon name="shield" size={18} />
                </span>
                <span>
                  <span className="block text-[15px] font-medium text-blue">Veteran-owned</span>
                  <span className="block text-[13px]">U.S. Marine Corps veteran broker</span>
                </span>
              </div>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-red">Serving families near</p>
              <ul className="mt-2 flex flex-wrap gap-1 text-xs text-blue">
                {["Fort Sam Houston", "Lackland", "Randolph", "Camp Bullis"].map((b) => (
                  <li key={b} className="rounded-full bg-cloud px-2.5 py-1">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Reviews />

      <InquirySection />
    </>
  );
}
