"use client";

import { useState } from "react";
import {
  ACRE_STEPS,
  money,
  PRICE_STEPS,
  PROPERTY_TYPES,
  ROOM_STEPS,
  SQFT_STEPS,
  YEAR_STEPS,
  type ListingFilters,
} from "@/lib/listingFormat";

const selectClass =
  "select-chevron h-12 w-full rounded-md border border-line bg-white pl-3 pr-9 text-[15px] text-blue focus:border-blue focus:outline-none";

function Select({ name, label, value, options }: { name: string; label: string; value?: number | string; options: { value: string | number; label: string }[] }) {
  return (
    <label>
      <span className="sr-only">{label}</span>
      <select name={name} defaultValue={value ?? ""} className={selectClass}>
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

/**
 * Search filters. On phones only the area and the Search button show until
 * "Filters" is opened; the extra filters stay folded on every screen size
 * unless one of them is in use.
 */
export function SearchForm({ filters, action, placeName }: { filters: ListingFilters; action: string; placeName?: string }) {
  const extraInUse = Boolean(filters.minSqft || filters.minAcres || filters.minYear);
  const mainInUse = Boolean(filters.minPrice || filters.maxPrice || filters.beds || filters.baths || filters.type);
  const [open, setOpen] = useState(mainInUse || extraInUse);
  const [more, setMore] = useState(extraInUse);
  const active = [filters.minPrice, filters.maxPrice, filters.beds, filters.baths, filters.type, filters.minSqft, filters.minAcres, filters.minYear].filter(Boolean).length;

  return (
    <form
      id="search"
      action={action}
      role="search"
      // Leave empty filters out of the address, so links stay short and clean
      onSubmit={(e) => {
        for (const el of Array.from(e.currentTarget.elements)) {
          if ((el instanceof HTMLInputElement || el instanceof HTMLSelectElement) && el.name && !el.value) el.disabled = true;
        }
        // Re-enable them if the visitor comes back with the browser's Back button
        setTimeout(() => {
          for (const el of Array.from(e.currentTarget?.elements ?? [])) if ("disabled" in el) (el as HTMLInputElement).disabled = false;
        }, 0);
      }}
      className="mt-8 rounded-lg bg-cloud p-4 sm:p-5"
    >
      {filters.sort && <input type="hidden" name="sort" value={filters.sort} />}
      <div className="grid grid-cols-[1fr_auto] gap-3 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_auto]">
        {placeName ? (
          <p className="flex h-12 items-center justify-between gap-3 rounded-md border border-line bg-white px-3 text-[15px] text-blue">
            <span className="truncate font-medium">{placeName} area</span>
            <button
              type="button"
              aria-controls="area-picker"
              onClick={() => {
                const picker = document.getElementById("area-picker") as HTMLDetailsElement | null;
                if (!picker) return;
                picker.open = true;
                picker.querySelector("summary")?.focus();
              }}
              className="shrink-0 text-sm underline underline-offset-4"
            >
              Change
            </button>
          </p>
        ) : (
          <label>
            <span className="sr-only">City or ZIP code</span>
            <input
              type="search"
              name="area"
              defaultValue={filters.area ?? ""}
              placeholder="City or ZIP code"
              maxLength={60}
              className="h-12 w-full rounded-md border border-line bg-white px-3 text-[15px] text-blue placeholder:text-slate/70 focus:border-blue focus:outline-none"
            />
          </label>
        )}

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="search-filters"
          className="h-12 rounded-md border border-line bg-white px-4 text-[15px] font-medium text-blue lg:hidden"
        >
          Filters{active ? ` (${active})` : ""}
        </button>

        <div id="search-filters" className={`col-span-2 grid-cols-2 gap-3 lg:col-span-5 lg:grid lg:grid-cols-5 ${open ? "grid" : "hidden"}`}>
          <Select name="min" label="Min price" value={filters.minPrice} options={PRICE_STEPS.map((p) => ({ value: p, label: money(p) }))} />
          <Select name="max" label="Max price" value={filters.maxPrice} options={PRICE_STEPS.map((p) => ({ value: p, label: money(p) }))} />
          <Select name="beds" label="Beds" value={filters.beds} options={ROOM_STEPS.map((r) => ({ value: r, label: `${r}+ bd` }))} />
          <Select name="baths" label="Baths" value={filters.baths} options={ROOM_STEPS.slice(0, 4).map((r) => ({ value: r, label: `${r}+ ba` }))} />
          <div className="col-span-2 lg:col-span-1">
            <Select name="type" label="Any type" value={filters.type} options={PROPERTY_TYPES} />
          </div>
        </div>

        <button
          type="submit"
          className="col-span-2 h-12 rounded-md bg-blue px-6 text-[15px] font-medium text-white transition-colors hover:bg-red lg:col-span-1"
        >
          Search
        </button>
      </div>

      <div className={open ? "" : "hidden lg:block"}>
        <button
          type="button"
          onClick={() => setMore((m) => !m)}
          aria-expanded={more}
          aria-controls="search-more"
          className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-blue underline-offset-4 hover:underline"
        >
          {more ? "Fewer filters" : "More filters: size, land, year built"}
          <span aria-hidden className={`transition-transform ${more ? "rotate-180" : ""}`}>
            ▾
          </span>
        </button>
        <div id="search-more" className={`mt-2 grid-cols-2 gap-3 sm:grid-cols-3 lg:max-w-2xl ${more ? "grid" : "hidden"}`}>
          <Select name="sqft" label="Min sqft" value={filters.minSqft} options={SQFT_STEPS.map((v) => ({ value: v, label: `${v.toLocaleString("en-US")}+ sqft` }))} />
          <Select name="acres" label="Min land" value={filters.minAcres} options={ACRE_STEPS.map((v) => ({ value: v, label: `${v}+ acres` }))} />
          <Select name="year" label="Built after" value={filters.minYear} options={YEAR_STEPS.map((v) => ({ value: v, label: `${v} or newer` }))} />
        </div>
      </div>
    </form>
  );
}
