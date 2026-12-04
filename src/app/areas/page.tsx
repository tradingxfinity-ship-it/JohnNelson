import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InquirySection } from "@/components/InquirySection";
import { Icon, type IconName } from "@/components/Sections";
import { ButtonLink, Container, Eyebrow, Section } from "@/components/ui";
import { areas, publishedAreas } from "@/content/areas";
import { getSearchPlace, placesByRegion, searchPlaces, type Region } from "@/content/searchPlaces";
import { CONTACT_HREF } from "@/content/site";

export const metadata: Metadata = {
  title: "Explore Communities near San Antonio",
  description:
    "Explore communities across San Antonio, the Hill Country, and Canyon Lake: community guides and homes for sale by area from John and Irma Nelson of Get It Sold Realty.",
  alternates: { canonical: "/areas" },
  ...(publishedAreas.length ? {} : { robots: { index: false, follow: false } }),
};

/** Where each region is and an icon for it. Geography only (fair housing: never who lives there). */
const REGION_INFO: Record<Region, { body: string; icon: IconName }> = {
  "San Antonio": { body: "The city and the small cities inside it, close to downtown.", icon: "home" },
  "North San Antonio": { body: "Along US-281 and Loop 1604 on the north side.", icon: "road" },
  "Northwest San Antonio": { body: "Out I-10 and Bandera Road toward the Hill Country.", icon: "tree" },
  "Texas Hill Country": { body: "Lakes, rivers, small towns, and acreage north and west of the city.", icon: "wave" },
  "Northeast & I-35 Corridor": { body: "Along I-35 toward New Braunfels and Seguin.", icon: "map" },
  "West & Southwest": { body: "Small towns and open land west of the city.", icon: "pin" },
  "South & Southeast": { body: "Country towns and acreage south and east of the city.", icon: "smallHome" },
};

/** Sold homes in the intro mosaic: tall, small, small, wide */
const MOSAIC = [
  "/images/portfolio/01.webp",
  "/images/portfolio/22.webp",
  "/images/portfolio/12.webp",
  "/images/portfolio/26.webp",
];

export default function AreasPage() {
  // Until the first guide is approved, list the drafts so they can be reviewed
  const guides = publishedAreas.length ? publishedAreas : areas;
  const guideSlugs = new Set(guides.map((g) => g.slug));
  const regions = placesByRegion();

  return (
    <>
      {/* Intro: blue hero with a mosaic of homes the team has sold */}
      <section className="relative isolate overflow-hidden bg-blue text-white">
        <div aria-hidden className="absolute -left-40 top-1/3 -z-10 h-[28rem] w-[28rem] rounded-full bg-white/[0.03]" />
        <div aria-hidden className="absolute -right-32 -top-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-red/10 blur-3xl" />
        <Container className="grid gap-10 py-12 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-14 lg:py-16">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[13px] font-medium text-white/80">
              <span aria-hidden className="h-px w-8 bg-red-light" />
              Explore communities
            </p>
            <h1 className="text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.25rem]">
              Explore communities around San Antonio.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]">
              From city neighborhoods to Hill Country acreage and lake homes. Read a community guide to see what John and
              Irma check before you buy or sell there, or browse homes for sale by area.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/homes" variant="inverse" className="min-h-11!">
                Search all homes
              </ButtonLink>
              <ButtonLink
                href={CONTACT_HREF}
                variant="secondary"
                className="min-h-11! border-white/40! bg-transparent! text-white! hover:bg-white/10!"
              >
                Ask about an area
              </ButtonLink>
            </div>
            <dl className="mt-9 grid max-w-lg grid-cols-3 divide-x divide-white/15 rounded-2xl bg-white/[0.06] ring-1 ring-white/15">
              {[
                { value: String(guides.length), label: "community guides" },
                { value: String(searchPlaces.length), label: "towns and areas" },
                { value: String(regions.length), label: "regions" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse px-4 py-4 sm:px-5">
                  <dt className="mt-1 text-xs leading-snug text-white/70 sm:text-[13px]">{stat.label}</dt>
                  <dd className="text-2xl font-medium leading-none tracking-[-0.03em] text-white sm:text-3xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Mosaic: one tall photo, two small, one wide */}
          <div aria-hidden className="grid h-[300px] grid-cols-3 grid-rows-2 gap-2.5 sm:h-[400px] sm:gap-3 lg:h-[440px]">
            {MOSAIC.map((src, i) => (
              <div
                key={src}
                className={`relative overflow-hidden rounded-2xl ring-1 ring-white/15 ${
                  i === 0 ? "row-span-2" : i === 3 ? "col-span-2" : ""
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes={i === 0 || i === 3 ? "(min-width: 1024px) 340px, 66vw" : "(min-width: 1024px) 170px, 33vw"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Community guides */}
      <Section className="border-t border-line py-14! lg:py-18!">
        <Container>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Community guides</Eyebrow>
              <h2 className="text-[1.75rem] font-medium leading-tight sm:text-3xl lg:text-[2.125rem]">
                Get to know the area before you move.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed md:text-right">
              Local costs, rules, and what to check, written by the team that sells there.
            </p>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((a, i) => {
              const place = getSearchPlace(a.slug);
              return (
                <li
                  key={a.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-shadow duration-200 hover:shadow-[0_24px_50px_-28px_rgb(0_40_104/0.45)]"
                >
                  <Link href={`/areas/${a.slug}`} className="relative block aspect-[16/10] overflow-hidden">
                    <Image
                      src={a.image.src}
                      alt=""
                      fill
                      priority={i === 0}
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-blue/80 via-blue/10 to-transparent" />
                    <span className="absolute bottom-4 left-5 flex items-center gap-2 text-xl font-medium text-white">
                      <Icon name="pin" size={18} className="text-red-light" />
                      {a.name}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="flex-1 text-[15px] leading-relaxed">{a.description}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <Link
                        href={`/areas/${a.slug}`}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-blue px-4 text-sm font-medium text-white transition-colors hover:bg-blue/90"
                      >
                        Read the guide <span aria-hidden>→</span>
                      </Link>
                      {place && (
                        <Link
                          href={`/homes-for-sale/${place.slug}`}
                          className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm font-medium text-blue transition-colors hover:border-blue"
                        >
                          Homes for sale
                        </Link>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* Every area, by region */}
      <Section className="bg-cloud py-14! lg:py-18!">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Homes by community</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-3xl lg:text-[2.125rem]">
              Browse homes in {searchPlaces.length} towns and areas.
            </h2>
            <p className="mt-3 text-base leading-relaxed sm:text-[17px]">
              Choose a community to see homes for sale there. Areas with a <span className="font-medium text-blue">guide</span>{" "}
              have one marked.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {regions.map(({ region, places }) => {
              const info = REGION_INFO[region];
              return (
                <li key={region} className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-line sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue text-white">
                      <Icon name={info.icon} size={20} />
                    </span>
                    <div>
                      <h3 className="text-lg font-medium leading-snug">
                        {region} <span className="text-sm font-normal text-slate">({places.length})</span>
                      </h3>
                      <p className="mt-0.5 text-[14px] leading-snug">{info.body}</p>
                    </div>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {places.map((p) => (
                      <li key={p.slug} className="flex">
                        <Link
                          href={`/homes-for-sale/${p.slug}`}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line px-3 text-sm font-medium text-blue transition-colors hover:border-blue hover:bg-blue hover:text-white"
                        >
                          <Icon name="pin" size={14} className="text-red" />
                          {p.name}
                        </Link>
                        {guideSlugs.has(p.slug) && (
                          <Link
                            href={`/areas/${p.slug}`}
                            className="-ml-px inline-flex min-h-9 items-center rounded-full bg-red/10 px-2.5 text-xs font-medium text-red hover:bg-red hover:text-white"
                            aria-label={`${p.name} community guide`}
                          >
                            guide
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <InquirySection />
    </>
  );
}
