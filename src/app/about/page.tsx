import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IRMA_YEARS, IrmaProfile, JohnProfile, TeamSkills } from "@/components/AboutTeam";
import { AreaMap } from "@/components/AreaMap";
import { Photo } from "@/components/Photo";
import { Reviews } from "@/components/Reviews";
import { SoldCarousel } from "@/components/SoldCarousel";
import { ArrowLink, ButtonLink, Container, Eyebrow, Section } from "@/components/ui";
import { publishedAreas } from "@/content/areas";
import { portfolio } from "@/content/portfolio";
import { CONTACT_HREF, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About The Nelson Team, San Antonio",
  description:
    "Meet John and Irma Nelson of Get It Sold Realty: a veteran-owned, husband-and-wife real estate team serving San Antonio with practical property experience and personal guidance.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Honest communication",
    body: "Straight answers and regular updates, so you always know where things stand.",
  },
  {
    title: "Hands-on, start to finish",
    body: "You work with John and Irma directly, from the first conversation to moving day.",
  },
  {
    title: "40+ years combined experience",
    body: "Local knowledge of neighborhoods across San Antonio, Canyon Lake, and the Hill Country.",
  },
  {
    title: "One team for every move",
    body: "Buying, selling, or renting, plus property management and notary services.",
  },
];

const HERO_BADGES: { label: string; icon: string; lang?: string }[] = [
  { label: "Veteran-owned", icon: "M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" },
  { label: "Se habla español", icon: "M4 5h16v11H9l-5 4z", lang: "es" },
  { label: "San Antonio, Texas", icon: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" },
];

const TRANSITIONS = [
  { title: "Preparing to retire", body: "Plan the move around your next chapter.", icon: "M3 12h4l3-8 4 16 3-8h4" },
  { title: "Moving to a smaller home", body: "Right-size without losing what matters.", icon: "M4 11l8-6 8 6M6 10v9h12v-9" },
  { title: "An inherited property", body: "Options for a home you didn’t plan to own.", icon: "M8 7h8M8 11h8M8 15h5M6 3h12v18H6z" },
  { title: "Helping a parent move", body: "Support for the whole family’s decision.", icon: "M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 16c1-1 2-1.5 3-1.5 2.5 0 5 1.8 5 4.5" },
];

// Distinct from the homes in the mosaic above
const militaryImage = {
  src: "/images/sold/san-antonio-78249/01.webp",
  alt: "Two-story home with a covered front porch sold by the team",
  width: 1152,
  height: 864,
};

const military = [
  { title: "Relocation", body: "Help understanding the area and planning your move, wherever you’re coming from." },
  { title: "Move-in timelines", body: "A search planned around report dates and moving windows." },
  { title: "The right part of town", body: "Neighborhoods compared for your commute, budget, and family." },
];

/** Links to the area's own page once it's published */
function AreaName({ name }: { name: string }) {
  const page = publishedAreas.find((p) => p.name === name);
  if (!page) return name;
  return (
    <Link href={`/areas/${page.slug}`} className="underline-offset-4 hover:underline">
      {name}
    </Link>
  );
}

export default function AboutPage() {
  // Homes per community in the portfolio, most first
  const byCity = [...portfolio.reduce((m, h) => m.set(h.city, (m.get(h.city) ?? 0) + 1), new Map<string, number>())]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  // Homes with full albums (no land) for the carousel, a few strong exteriors first
  const albumHomes = portfolio.filter((h) => (h.album || h.photos?.length) && !h.details.includes("Land"));
  const preferred = ["78258", "78248", "78213"];
  const carouselHomes = [
    ...preferred.map((zip) => albumHomes.find((h) => h.zip === zip)).filter((h) => h !== undefined),
    ...albumHomes.filter((h) => !preferred.includes(h.zip)),
  ];

  return (
    <>
      {/* Intro */}
      <section className="relative isolate overflow-hidden bg-blue text-white">
        <div aria-hidden className="absolute -left-40 top-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-white/[0.03]" />
        <div aria-hidden className="absolute -right-24 -top-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-red/10 blur-3xl" />

        <Container className="pb-10 pt-12 lg:pb-12 lg:pt-16">
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
            <div className="max-w-xl">
              <p className="mb-4 flex items-center gap-3 text-[13px] font-medium text-white/80">
                <span aria-hidden className="h-px w-8 bg-red-light" />
                The Nelson Team · Get It Sold Realty
              </p>
              <h1 className="text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.5rem]">
                Meet John{" "}
                <br />
                <span className="text-red-light">&amp;</span> Irma Nelson.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-[17px]">
                Buying or selling a home is a major life decision. We’re a husband-and-wife team serving San Antonio and
                the Hill Country, and we treat every client with the care and respect they deserve.
              </p>
              <p className="mt-4 border-l-2 border-red-light pl-3.5 text-[15px] font-medium text-white sm:text-base">
                Our philosophy is simple: your goals come first.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={CONTACT_HREF} variant="inverse" className="min-h-11! px-5! text-[15px]!">
                  Talk to John and Irma
                </ButtonLink>
                <ButtonLink
                  href="/portfolio"
                  variant="secondary"
                  className="min-h-11! border-white/40! bg-transparent! px-5! text-[15px]! text-white! hover:bg-white/10!"
                >
                  See homes we’ve sold
                </ButtonLink>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {HERO_BADGES.map((badge) => (
                  <li
                    key={badge.label}
                    lang={badge.lang}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-medium text-white ring-1 ring-white/15"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-red-light">
                      <path d={badge.icon} />
                    </svg>
                    {badge.label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Photo: shown near its real size (the original is 800px wide) so it stays sharp; nothing laid over the faces */}
            <figure className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[1.5rem] bg-white shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)] sm:overflow-visible sm:rounded-none sm:bg-transparent sm:px-6 sm:pb-8 sm:shadow-none lg:mx-0 lg:w-[480px] xl:w-[520px]">
              <div aria-hidden className="absolute inset-x-2 bottom-0 top-8 hidden rounded-[2rem] border-2 border-red-light/50 sm:block" />
              {site.images.team && (
                <div className="relative overflow-hidden bg-[#2a2d33] sm:rounded-[1.75rem] sm:shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] sm:ring-1 sm:ring-white/15">
                  <Image
                    src={site.images.team.src}
                    alt={site.images.team.alt}
                    width={site.images.team.width}
                    height={site.images.team.height}
                    priority
                    quality={90}
                    sizes="(min-width: 1280px) 520px, (min-width: 1024px) 480px, (min-width: 640px) 520px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              )}

              {/* Phones: a two-column caption under the photo. Larger screens: name pills on the frame's edges, clear of their faces */}
              <figcaption className="grid grid-cols-2 divide-x divide-line sm:contents">
                <span className="flex min-w-0 items-center gap-2.5 px-3.5 py-3 text-blue sm:absolute sm:bottom-0 sm:gap-3 sm:rounded-full sm:bg-white sm:py-1.5 sm:pl-1.5 sm:pr-4 sm:shadow-[0_16px_40px_-16px_rgb(0_0_0/0.6)] sm:-left-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red text-white sm:h-8 sm:w-8">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
                      <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
                    </svg>
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[13px] font-medium sm:text-sm">John Nelson</span>
                    <span className="block text-[11px] text-slate sm:text-xs">Broker/Owner · USMC veteran</span>
                  </span>
                </span>
                <span className="flex min-w-0 items-center gap-2.5 px-3.5 py-3 text-blue sm:absolute sm:bottom-0 sm:gap-3 sm:rounded-full sm:bg-white sm:py-1.5 sm:pl-1.5 sm:pr-4 sm:shadow-[0_16px_40px_-16px_rgb(0_0_0/0.6)] sm:-right-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue text-white sm:h-8 sm:w-8">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
                      <path d="M4 5h16v11H9l-5 4z" />
                    </svg>
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[13px] font-medium sm:text-sm">Irma Nelson</span>
                    <span className="block text-[11px] text-slate sm:text-xs">Agent · English &amp; Español</span>
                  </span>
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Track record */}
          <dl
            aria-label="By the numbers"
            className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/15 sm:mt-14 lg:mt-16 lg:grid-cols-4"
          >
            {[
              ...site.stats,
              { value: site.zillow.rating, label: `Zillow rating, ${site.zillow.reviewCount} reviews` },
            ].map((stat, i) => (
              <div key={stat.label} className="flex flex-col-reverse gap-0.5 bg-blue px-4 py-4 sm:gap-1 sm:px-7 sm:py-6">
                <dt className="text-xs leading-snug text-white/70 sm:text-sm">{stat.label}</dt>
                <dd className="flex flex-wrap items-center gap-x-2 text-2xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
                  {stat.value}
                  {i === 3 && (
                    <span aria-hidden className="text-xs text-red-light sm:text-base">
                      ★★★★★
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* John and Irma */}
      <Section>
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Who you’ll work with</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-4xl">
              Practical experience, personal attention.
            </h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-2">
            <article className="bg-white p-7 sm:p-10">
              <p className="text-sm font-medium text-red">John Nelson</p>
              <p className="mt-1 text-[13px]">Broker/Owner · U.S. Marine Corps veteran · Homebuilder</p>
              <h3 className="mt-3 text-2xl font-medium">Experience beyond the real estate contract</h3>
              <p className="mt-4 leading-relaxed">
                John is the broker/owner of Get It Sold Realty, a United States Marine Corps veteran, and an experienced
                real estate investor, homebuilder, and renovation professional, which gives him a perspective that goes
                well beyond traditional real estate sales.
              </p>
              <p className="mt-4 leading-relaxed">
                He understands what goes into building a home, evaluating a property’s condition, managing
                renovations, and analyzing investments: decisions that can shape a family’s financial future. That
                hands-on experience helps clients see both the opportunities and the potential challenges of a
                property.
              </p>
              <ArrowLink href="#john" className="mt-6">
                More about John
              </ArrowLink>
            </article>
            <article className="bg-white p-7 sm:p-10">
              <p className="text-sm font-medium text-red">Irma Nelson</p>
              <p className="mt-1 text-[13px]">Real Estate Agent · Buyer &amp; Seller Specialist · English &amp; Spanish</p>
              <h3 className="mt-3 text-2xl font-medium">Finding the right home, not just a house</h3>
              <p className="mt-4 leading-relaxed">
                Irma has {IRMA_YEARS} years of experience representing buyers and sellers across San Antonio and the Texas
                Hill Country. She specializes in hands-on property searches, guiding first-time buyers, home staging, and
                keeping every step of a sale on track.
              </p>
              <p className="mt-4 leading-relaxed">
                She works with clients in English and Spanish, and she’s known for quick answers and regular updates, so
                you’re never left wondering what happens next.
              </p>
              <ArrowLink href="#irma" className="mt-6">
                More about Irma
              </ArrowLink>
            </article>
          </div>
        </Container>
      </Section>

      <IrmaProfile />

      <JohnProfile />

      <TeamSkills />

      {/* How we work */}
      <Section className="border-t border-line">
        <Container className="grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-20">
          <div className="flex flex-col rounded-lg border-2 border-red bg-blue p-7 sm:p-9">
            <p className="mb-4 flex items-center gap-3 text-sm font-medium text-white/80">
              <span aria-hidden className="h-px w-8 bg-red-light" />
              How we work
            </p>
            <h2 className="text-[1.75rem] font-medium leading-tight text-white sm:text-4xl">
              What working with us looks like.
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-white/80">
              You work with John and Irma themselves, with honest answers and thoughtful guidance from the first
              conversation to closing.
            </p>
            <div className="mt-8 lg:mt-auto lg:pt-10">
              <ButtonLink href={CONTACT_HREF} variant="inverse" className="w-full sm:w-auto">
                Talk to John and Irma
              </ButtonLink>
            </div>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title} className="bg-white p-7 lg:p-8">
                <span className="text-sm font-medium text-red">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-medium">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Homes we've sold */}
      <Section className="border-t border-line">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Our work</Eyebrow>
              <h2 className="text-[1.75rem] font-medium leading-tight sm:text-4xl">Homes we’ve helped sell.</h2>
            </div>
            <ArrowLink href="/portfolio" className="text-[15px]">
              See all {portfolio.length} homes in our portfolio
            </ArrowLink>
          </div>
          <div className="mt-10">
            <SoldCarousel homes={carouselHomes} />
          </div>
        </Container>
      </Section>

      {/* Life transitions */}
      <Section className="border-t border-line">
        <Container className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-16">
          <div className="relative">
            <Photo
              image={site.images.transitions}
              fallbackAlt="A San Antonio home"
              shape="archRight"
              sizes="(min-width: 1024px) 480px, 100vw"
              className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-[4/5]"
            />
            <div className="absolute -bottom-6 left-4 right-4 rounded-xl bg-white p-5 shadow-[0_24px_50px_-24px_rgb(0_40_104/0.45)] ring-1 ring-line sm:left-auto sm:right-6 sm:max-w-xs lg:-right-8">
              <p className="text-sm font-medium text-red">Our promise</p>
              <p className="mt-1 text-lg font-medium leading-snug text-blue">Clear options. No pressure. Your pace.</p>
            </div>
          </div>
          <div className="pt-6 lg:pt-0">
            <Eyebrow>Life transitions</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-[2.75rem]">
              Helping families navigate life’s transitions.
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              Some of the most important real estate decisions happen during life’s biggest changes. They’re emotional as
              well as financial, so we simplify the process, explain your options, and help you decide without
              unnecessary pressure.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {TRANSITIONS.map((t) => (
                <li key={t.title} className="flex gap-4 rounded-xl bg-cloud p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue ring-1 ring-line">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d={t.icon} />
                    </svg>
                  </span>
                  <span>
                    <span className="block font-medium text-blue">{t.title}</span>
                    <span className="mt-0.5 block text-[14px] leading-snug">{t.body}</span>
                  </span>
                </li>
              ))}
            </ul>
            <ButtonLink href="/senior-transitions" variant="secondary" className="mt-8">
              Senior living &amp; life transitions
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* Rooted in service */}
      <section id="service" className="relative isolate overflow-hidden bg-blue py-20 text-white lg:py-28">
        <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-white/[0.04]" />
        <div aria-hidden className="absolute -bottom-48 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-red/10" />
        <Container>
          <div className="grid gap-12 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-16">
            <div>
              <p className="mb-4 flex items-center gap-3 text-sm font-medium text-white/80">
                <span aria-hidden className="h-px w-8 bg-red-light" />
                Rooted in service
              </p>
              <h2 className="text-[1.75rem] font-medium leading-tight text-white sm:text-[2.75rem]">
                Rooted in service. Committed to our community.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/80">
                Service has always been part of our lives. John’s years as a United States Marine, and his community
                outreach and recovery ministry, shaped how we work: our word should mean something, and doing what’s
                right for our clients is always good business.
              </p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Our values">
                {["Integrity", "Accountability", "Compassion", "Relationships first"].map((v) => (
                  <li key={v} className="rounded-full border border-white/25 px-4 py-1.5 text-sm font-medium text-white">
                    {v}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/15">
                <Image src={militaryImage.src} alt={militaryImage.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
              </div>
              <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-blue shadow-[0_20px_40px_-20px_rgb(0_0_0/0.5)]">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
                    <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
                  </svg>
                </span>
                <span>
                  <span className="block text-sm font-medium">Veteran-owned</span>
                  <span className="block text-xs text-slate">U.S. Marine Corps veteran broker</span>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-white/15 pt-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-2xl font-medium text-white">For military families</h3>
                <p className="mt-1.5 text-white/75">Moving to, from, or within San Antonio on someone else’s schedule.</p>
              </div>
              <ButtonLink href="/veterans" variant="inverse" className="shrink-0">
                Veterans &amp; military families
              </ButtonLink>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {military.map((m, i) => (
                <li key={m.title} className="rounded-xl bg-white/[0.06] p-6 ring-1 ring-white/10 transition-colors hover:bg-white/[0.1]">
                  <span className="text-sm font-medium text-red-light">0{i + 1}</span>
                  <h4 className="mt-2 text-lg font-medium text-white">{m.title}</h4>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-white/75">{m.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Where we work */}
      <Section className="border-t border-line">
        <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>Where we work</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-4xl">San Antonio and the Hill Country.</h2>
            <p className="mt-4 leading-relaxed">
              From city neighborhoods to lake and Hill Country homes, John and Irma help clients across the region.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { value: String(site.serviceAreas.length), label: "Service areas" },
                { value: String(portfolio.length), label: "Portfolio homes" },
                { value: String(site.languages.length), label: site.languages.join(" & ") },
              ].map((s) => (
                // Column-reverse keeps the number above its label; justify-end pins both to the top
                <div key={s.label} className="flex flex-col-reverse justify-end rounded-md bg-blue px-3 py-4 sm:px-5 sm:py-5">
                  <dt className="mt-1 text-xs leading-snug text-white/75 sm:text-[13px]">{s.label}</dt>
                  <dd className="text-2xl font-medium leading-none tracking-[-0.03em] text-white sm:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-8 text-sm font-medium text-blue">Service areas</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {site.serviceAreas.map((a) => (
                <li key={a} className="rounded-full bg-cloud px-3 py-1 text-[13px] text-blue">
                  <AreaName name={a} />
                </li>
              ))}
            </ul>
            <ArrowLink href="/portfolio" className="mt-8 text-[15px]">
              Browse homes by area
            </ArrowLink>
          </div>

          <div className="relative">
            <div className="relative isolate h-[360px] overflow-hidden rounded-lg rounded-tr-[clamp(64px,14vw,180px)] border border-line sm:h-[520px]">
              <AreaMap reserveBottomLeft={[290, 0]} />
            </div>
            {/* Homes sold by area: laid over the map on larger screens, below it on phones */}
            <div className="mt-3 rounded-md border border-line bg-white p-4 sm:absolute sm:bottom-5 sm:left-5 sm:z-[500] sm:mt-0 sm:w-[280px] sm:border-0 sm:bg-white/95 sm:p-5 sm:shadow-sm sm:backdrop-blur-sm">
              <p className="text-sm font-medium text-blue">Homes in our portfolio</p>
              <ul className="mt-3 space-y-2.5">
                {byCity.slice(0, 5).map(([city, n]) => (
                  <li key={city}>
                    <div className="flex items-baseline justify-between text-[13px]">
                      <span className="text-blue">{city}</span>
                      <span className="tabular-nums">{n}</span>
                    </div>
                    <div className="mt-1 h-1 rounded-full bg-line">
                      <div className="h-1 rounded-full bg-red" style={{ width: `${(n / byCity[0][1]) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Reviews />

      {/* Call to action */}
      <section className="relative isolate overflow-hidden bg-blue py-20 lg:py-26">
        {site.images.contact && (
          <Image src={site.images.contact.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-blue/80" />
        <Container className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-medium text-white sm:text-4xl">Let’s talk about your next chapter.</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/80">
              Whether you’re buying, selling, building, investing, or simply exploring your options, we’d welcome the
              chance to help. Share a few details, or call{" "}
              <a href={site.contact.phoneHref} className="font-medium text-white underline underline-offset-4">
                {site.contact.phoneDisplay}
              </a>
              .
            </p>
            <p className="mt-6 text-white">
              <span className="font-medium">John &amp; Irma Nelson</span>
              <span className="block text-sm text-white/70">The Nelson Team · A Legacy of Service</span>
            </p>
          </div>
          <ButtonLink href={CONTACT_HREF} variant="inverse" className="w-full sm:w-auto">
            Talk to John and Irma
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
