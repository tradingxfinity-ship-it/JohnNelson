"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { SORTS, type Listing, type SortKey } from "@/lib/listingFormat";
import { ListingCard } from "./ListingCard";

const ListingsMap = dynamic(() => import("./ListingsMapClient"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-cloud" />,
});

const selectClass =
  "select-chevron h-10 rounded-md border border-line bg-white pl-3 pr-9 text-sm text-blue focus:border-blue focus:outline-none";

/**
 * Results as cards with a map. Desktop shows both side by side (the map can be
 * hidden); phones switch between List and Map.
 */
export function SearchResults({ listings, summary, sort }: { listings: Listing[]; summary: string; sort?: SortKey }) {
  const [mobileView, setMobileView] = useState<"list" | "map">("list");
  const [mapOpen, setMapOpen] = useState(true);
  const hasPins = listings.some((l) => l.Latitude != null && l.Longitude != null);
  const showMap = hasPins && mapOpen;
  // The map's code and tiles load only when it can be seen: on desktop, or after "Map" is tapped on a phone
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const mountMap = (wide && showMap) || mobileView === "map";

  // Sorting submits the search form so the other filters are kept
  const onSort = (value: string) => {
    const form = document.getElementById("search") as HTMLFormElement | null;
    if (!form) return;
    let input = form.querySelector<HTMLInputElement>('input[name="sort"]');
    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = "sort";
      form.appendChild(input);
    }
    input.value = value;
    form.requestSubmit();
  };

  const tab = (v: "list" | "map", label: string) => (
    <button
      type="button"
      onClick={() => setMobileView(v)}
      aria-pressed={mobileView === v}
      className={`h-10 px-4 text-sm font-medium ${mobileView === v ? "bg-blue text-white" : "bg-white text-blue"}`}
    >
      {label}
    </button>
  );

  return (
    <div className="mt-8">
      <h2 className="sr-only">Search results</h2>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[15px]" aria-live="polite">
          {summary}
        </p>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only sm:not-sr-only">Sort</span>
            <select value={sort ?? "newest"} onChange={(e) => onSort(e.target.value)} className={selectClass}>
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          {hasPins && (
            <>
              <div className="flex overflow-hidden rounded-md border border-line lg:hidden" role="group" aria-label="Show results as">
                {tab("list", "List")}
                {tab("map", "Map")}
              </div>
              <button
                type="button"
                onClick={() => setMapOpen((o) => !o)}
                aria-pressed={mapOpen}
                className="hidden h-10 rounded-md border border-line bg-white px-4 text-sm font-medium text-blue lg:block"
              >
                {mapOpen ? "Hide map" : "Show map"}
              </button>
            </>
          )}
        </div>
      </div>

      <div className={`mt-6 ${showMap ? "lg:grid lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-8" : ""}`}>
        <ul
          className={`grid gap-x-6 gap-y-12 sm:grid-cols-2 ${showMap ? "" : "lg:grid-cols-3"} ${mobileView === "map" ? "hidden lg:grid" : ""}`}
        >
          {listings.map((l, i) => (
            <li key={l.ListingKey}>
              <ListingCard listing={l} priority={i === 0} />
            </li>
          ))}
        </ul>
        {hasPins && (
          <div
            role="region"
            aria-label="Map of these homes"
            className={`relative isolate overflow-hidden rounded-lg border border-line ${
              mobileView === "map" ? "h-[70vh]" : "hidden"
            } ${showMap ? "lg:sticky lg:top-28 lg:block lg:h-[calc(100vh-9rem)]" : "lg:hidden"}`}
          >
            {mountMap && <ListingsMap listings={listings} />}
          </div>
        )}
      </div>
      {hasPins && <p className="mt-4 text-sm">Map pins show approximate locations.</p>}
    </div>
  );
}
