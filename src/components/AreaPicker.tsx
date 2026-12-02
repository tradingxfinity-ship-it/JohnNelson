import Link from "next/link";
import { placesByRegion, searchPlaces, type SearchPlace } from "@/content/searchPlaces";

const chip = (active: boolean) =>
  `inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors ${
    active ? "border-blue bg-blue text-white" : "border-line text-blue hover:border-blue"
  }`;

/**
 * "Browse by area": sits just under the search bar, closed, so it's in reach
 * without pushing the results down. Opens to the area search pages by region.
 */
export function AreaPicker({ place }: { place?: SearchPlace }) {
  return (
    <details id="area-picker" className="group/picker mt-4 rounded-lg border border-line bg-white">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2.5 text-[15px] font-medium text-blue">
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          Browse homes by area
        </span>
        <span className="flex items-center gap-2 text-sm text-slate">
          <span className="hidden sm:inline">{place ? `${place.name} selected` : `${searchPlaces.length} areas`}</span>
          <svg
            aria-hidden
            width="12"
            height="12"
            viewBox="0 0 12 12"
            className="transition-transform group-open/picker:rotate-180"
          >
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
      </summary>

      <nav aria-label="Homes for sale by area" className="border-t border-line px-4 pb-2">
        <p className="pt-3">
          <Link href="/homes" aria-current={place ? undefined : "page"} className={chip(!place)}>
            All areas
          </Link>
        </p>
        <div className="mt-2 divide-y divide-line">
          {placesByRegion().map(({ region, places }, i) => (
            <details
              key={region}
              open={place ? places.some((p) => p.slug === place.slug) : i === 0}
              className="group/region"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 font-medium text-blue [&::-webkit-details-marker]:hidden">
                <span>
                  {region} <span className="text-sm font-normal text-slate">({places.length})</span>
                </span>
                <span aria-hidden className="text-lg leading-none transition-transform group-open/region:rotate-45">
                  +
                </span>
              </summary>
              <ul className="flex flex-wrap gap-2 pb-4 pt-1">
                {places.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/homes-for-sale/${p.slug}`}
                      aria-current={p.slug === place?.slug ? "page" : undefined}
                      className={chip(p.slug === place?.slug)}
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </nav>
    </details>
  );
}
