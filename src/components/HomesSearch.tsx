import Link from "next/link";
import type { SearchPlace } from "@/content/searchPlaces";
import { describeFilters, type ListingFilters } from "@/lib/listingFormat";
import { searchListings } from "@/lib/listings";
import { AreaPicker } from "./AreaPicker";
import { ListingNotice } from "./ListingNotice";
import { SaveSearch } from "./SaveSearch";
import { SearchForm } from "./SearchForm";
import { SearchResults } from "./SearchResults";
import { ButtonLink } from "./ui";

/** Search filters, results with a map, paging, alerts, and LERA's notice. Shared by /homes and the area search pages. */
export async function HomesSearch({
  filters,
  params,
  basePath,
  place,
}: {
  filters: ListingFilters;
  params: Record<string, string | string[] | undefined>;
  basePath: string;
  place?: SearchPlace;
}) {
  const results = await searchListings({ ...filters, place });
  const pages = Math.max(1, Math.ceil(results.total / results.pageSize));
  const pageHref = (page: number) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (typeof v === "string" && v && k !== "page") q.set(k, v);
    if (page > 1) q.set("page", String(page));
    const s = q.toString();
    return `${basePath}${s ? `?${s}` : ""}`;
  };
  const summary = `${results.total === 1 ? "1 home" : `${results.total.toLocaleString("en-US")} homes`}${pages > 1 ? ` · Page ${results.page} of ${pages}` : ""}`;

  return (
    <>
      <SearchForm filters={filters} action={basePath} placeName={place?.name} />
      <AreaPicker place={place} />

      {results.source === "site" && (
        <p className="mt-6 rounded-md border border-line px-4 py-3 text-[15px]">
          Full MLS search is coming soon. For now, these are our own listings.{" "}
          <Link href="/buy#contact" className="font-medium text-blue underline underline-offset-4">
            Tell us what you’re looking for
          </Link>{" "}
          and we’ll send matching homes.
        </p>
      )}

      {results.listings.length > 0 ? (
        <SearchResults listings={results.listings} summary={summary} sort={filters.sort} />
      ) : (
        <div className="mt-8 rounded-lg bg-cloud p-8">
          <p className="text-lg text-blue">No homes match those filters right now. Try a wider price range or another area.</p>
          <ButtonLink href={basePath} variant="secondary" className="mt-6">
            Clear filters
          </ButtonLink>
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="Results pages" className="mt-12 flex items-center justify-center gap-3">
          {results.page > 1 && (
            <ButtonLink href={pageHref(results.page - 1)} variant="secondary">
              ← Previous
            </ButtonLink>
          )}
          {results.page < pages && <ButtonLink href={pageHref(results.page + 1)}>Next →</ButtonLink>}
        </nav>
      )}

      <SaveSearch summary={describeFilters({ ...filters, place })} place={place?.slug} />


      {results.source === "lera" && <ListingNotice fetchedAt={results.fetchedAt} />}
    </>
  );
}
