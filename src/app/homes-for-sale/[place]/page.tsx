import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomesSearch } from "@/components/HomesSearch";
import { JsonLd } from "@/components/JsonLd";
import { ArrowLink, Container, Eyebrow, Section } from "@/components/ui";
import { getArea } from "@/content/areas";
import { getSearchPlace, searchPlaces } from "@/content/searchPlaces";
import { readFilters } from "@/lib/listingFormat";
import { feedConfigured } from "@/lib/listings";
import { breadcrumbs } from "@/lib/structuredData";

type Props = {
  params: Promise<{ place: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return searchPlaces.map((p) => ({ place: p.slug }));
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const place = getSearchPlace((await params).place);
  if (!place) return { title: "Area not found" };
  const filtered = Object.keys(await searchParams).length > 0;
  return {
    title: `${place.name}, TX Homes for Sale`,
    description: `Browse homes, land, and rentals for sale in ${place.name}, Texas, and ask John and Irma Nelson of Get It Sold Realty about any of them.`,
    alternates: { canonical: `/homes-for-sale/${place.slug}` },
    // Until the MLS feed is live these pages only hold the team's own few listings, so keep them out of Google.
    // Filtered versions always stay out, so Google indexes one page per area.
    ...(!feedConfigured() || filtered ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function PlacePage({ params, searchParams }: Props) {
  const place = getSearchPlace((await params).place);
  if (!place) notFound();
  const query = await searchParams;
  const guide = place.areaGuide ? getArea(place.areaGuide) : undefined;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Search homes", path: "/homes" },
    { name: place.name, path: `/homes-for-sale/${place.slug}` },
  ];

  return (
    <Section className="pt-8! lg:pt-10!">
      <JsonLd data={breadcrumbs(crumbs)} />
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap gap-x-2 text-sm">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i < crumbs.length - 1 ? (
                  <Link href={c.path} className="text-blue underline-offset-4 hover:underline">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Eyebrow>Homes for sale</Eyebrow>
        <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">{place.name} homes for sale.</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          Homes, land, and rentals in and around {place.name}. Ask John and Irma about any home you see, including other
          agents’ listings.
        </p>
        {guide?.published && (
          <ArrowLink href={`/areas/${guide.slug}`} className="mt-4 text-[15px]">
            What to know about buying in {place.name}
          </ArrowLink>
        )}

        <HomesSearch filters={readFilters(query)} params={query} basePath={`/homes-for-sale/${place.slug}`} place={place} />
      </Container>
    </Section>
  );
}
