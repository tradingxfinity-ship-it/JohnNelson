/**
 * Listing types, search filters, and display helpers. Safe to use in browser
 * components; fetching listings lives in listings.ts (server only).
 */

export type ListingPhoto = { url: string; width?: number; height?: number };

export type Listing = {
  /** Stable key used in the page URL */
  ListingKey: string;
  ListingId?: string;
  StandardStatus: string;
  ListPrice: number;
  /** Null when the seller has withheld the address from internet display */
  UnparsedAddress: string | null;
  City: string;
  StateOrProvince: string;
  PostalCode: string;
  PropertyType: string;
  BedroomsTotal?: number;
  BathroomsTotalInteger?: number;
  LivingArea?: number;
  LotSizeAcres?: number;
  YearBuilt?: number;
  Latitude?: number;
  Longitude?: number;
  PublicRemarks?: string;
  ListAgentFullName?: string;
  ListOfficeName?: string;
  ListOfficePhone?: string;
  ModificationTimestamp?: string;
  Media: ListingPhoto[];
  /** True for the team's own listings */
  isOurs: boolean;
};

export const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "size", label: "Largest" },
] as const;
export type SortKey = (typeof SORTS)[number]["value"];

/** Cities and ZIP codes that make up a named area, for area search pages */
export type PlaceFilter = { name: string; cities: string[]; zips: string[] };

export type ListingFilters = {
  area?: string;
  place?: PlaceFilter;
  minPrice?: number;
  maxPrice?: number;
  beds?: number;
  baths?: number;
  type?: string;
  minSqft?: number;
  minAcres?: number;
  minYear?: number;
  sort?: SortKey;
  page?: number;
};

export type ListingResults = {
  listings: Listing[];
  total: number;
  page: number;
  pageSize: number;
  /** "lera" when results come from the LERA MLS feed; "site" for the team's own listings */
  source: "lera" | "site";
  /** When the feed was last read (LERA source only) */
  fetchedAt?: string;
};

export const PAGE_SIZE = 24;

export const PROPERTY_TYPES = [
  { value: "Residential", label: "Homes" },
  { value: "Land", label: "Land" },
  { value: "Residential Income", label: "Multi-family" },
  { value: "Residential Lease", label: "Rentals" },
];

export const PRICE_STEPS = [100000, 200000, 300000, 400000, 500000, 750000, 1000000, 1500000];
export const ROOM_STEPS = [1, 2, 3, 4, 5];
export const SQFT_STEPS = [1000, 1500, 2000, 2500, 3000, 4000];
export const ACRE_STEPS = [0.25, 0.5, 1, 2, 5, 10];
export const YEAR_STEPS = [1980, 1990, 2000, 2010, 2015, 2020];

type Params = Record<string, string | string[] | undefined>;

/** Reads search filters from a page's query string, ignoring anything unexpected. */
export function readFilters(p: Params): ListingFilters {
  const one = (k: string) => (typeof p[k] === "string" ? (p[k] as string).trim() : "");
  const n = (k: string) => {
    const v = Number(one(k));
    return Number.isFinite(v) && v > 0 ? v : undefined;
  };
  const type = one("type");
  const sort = one("sort");
  return {
    area: one("area").slice(0, 60) || undefined,
    minPrice: n("min"),
    maxPrice: n("max"),
    beds: n("beds"),
    baths: n("baths"),
    type: PROPERTY_TYPES.some((t) => t.value === type) ? type : undefined,
    minSqft: n("sqft"),
    minAcres: n("acres"),
    minYear: n("year"),
    sort: SORTS.some((s) => s.value === sort) ? (sort as SortKey) : undefined,
    page: n("page"),
  };
}

export const money = (v: number) => (v >= 1000000 ? `$${v / 1000000}M` : `$${v / 1000}k`);

/** A short, readable summary of a search, e.g. "Boerne · $300k–$500k · 3+ bd · Homes". */
export function describeFilters(f: ListingFilters) {
  const price =
    f.minPrice && f.maxPrice
      ? `${money(f.minPrice)}–${money(f.maxPrice)}`
      : f.minPrice
        ? `${money(f.minPrice)}+`
        : f.maxPrice
          ? `Up to ${money(f.maxPrice)}`
          : "";
  return [
    f.place?.name ?? f.area ?? "Anywhere in the area",
    price,
    f.beds && `${f.beds}+ bd`,
    f.baths && `${f.baths}+ ba`,
    f.type && PROPERTY_TYPES.find((t) => t.value === f.type)?.label,
    f.minSqft && `${f.minSqft.toLocaleString("en-US")}+ sqft`,
    f.minAcres && `${f.minAcres}+ acres`,
    f.minYear && `Built ${f.minYear} or later`,
  ]
    .filter(Boolean)
    .join(" · ");
}

export const formatPrice = (n: number) =>
  n ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }) : "Price on request";

/** Compact price for map pins: $332K, $1.25M */
export const shortPrice = (n: number) =>
  !n ? "—" : n >= 1000000 ? `$${(n / 1000000).toFixed(n >= 10000000 ? 0 : 2).replace(/\.?0+$/, "")}M` : `$${Math.round(n / 1000)}K`;

export function listingFacts(l: Listing) {
  return [
    l.BedroomsTotal != null && `${l.BedroomsTotal} bd`,
    l.BathroomsTotalInteger != null && `${l.BathroomsTotalInteger} ba`,
    l.LivingArea != null && `${l.LivingArea.toLocaleString("en-US")} sqft`,
    l.LotSizeAcres != null && l.PropertyType === "Land" && `${l.LotSizeAcres} acres`,
  ].filter(Boolean) as string[];
}

export const listingTitle = (l: Listing) => l.UnparsedAddress ?? `Home in ${l.City}`;
export const listingPlace = (l: Listing) => `${l.City}, ${l.StateOrProvince} ${l.PostalCode}`.trim();
