import "server-only";
import { findPlaceByName } from "@/content/searchPlaces";
import { site } from "@/content/site";

/**
 * Listings for the Search homes and Our listings pages.
 *
 * Field names follow the RESO Data Dictionary, the standard LERA MLS uses for
 * its Web API feed. When LERA_RESO_URL and LERA_RESO_TOKEN are set, listings
 * come from LERA (see docs/WEBSITE-PLAN.md for the display rules this file and
 * the pages follow). Until then, the team's own listings from site content are
 * served in the same shape, so the pages work before the feed is connected.
 */

import {
  PAGE_SIZE,
  type Listing,
  type ListingFilters,
  type ListingResults,
  type SortKey,
} from "./listingFormat";

export * from "./listingFormat";

/** LERA allows refreshing no less often than every 12 hours; read the feed hourly. */
const REVALIDATE_SECONDS = 60 * 60;

/**
 * Statuses that may be shown. LERA's rules (revised October 27, 2026) prohibit
 * only expired and withdrawn listings on IDX displays (rule 18.3.9), so active,
 * under-contract, and pending listings are shown.
 */
const DISPLAY_STATUSES = ["Active", "ActiveUnderContract", "Active Under Contract", "Pending"];

/** Only displayable statuses, and never a listing whose seller opted out of internet display (MLS rule 18.2.3). */
const DISPLAY_FILTER = `(${DISPLAY_STATUSES.map((s) => `StandardStatus eq '${s}'`).join(" or ")}) and InternetEntireListingDisplayYN ne false`;

export function feedConfigured() {
  return Boolean(process.env.LERA_RESO_URL && process.env.LERA_RESO_TOKEN);
}

export async function searchListings(filters: ListingFilters): Promise<ListingResults> {
  return feedConfigured() ? searchLera(filters) : searchSite(filters);
}

/** The team's own current listings, from the feed when connected. */
export async function ourListings(): Promise<ListingResults> {
  if (feedConfigured() && process.env.LERA_OFFICE_MLS_ID) return searchLera({}, true);
  return searchSite({});
}

export async function getListing(key: string): Promise<{ listing: Listing; source: "lera" | "site" } | null> {
  const local = siteListings().find((l) => l.ListingKey === key);
  if (local) return { listing: local, source: "site" };
  if (!feedConfigured()) return null;
  // Same rules as search: a listing hidden from search can't be opened by its address either
  const rows = await leraQuery({ filter: `ListingKey eq '${key.replace(/'/g, "''")}' and ${DISPLAY_FILTER}`, top: 1, skip: 0 });
  const listing = rows.value.filter(allowed).map(fromReso).find(displayable);
  return listing ? { listing, source: "lera" } : null;
}


// ---------- LERA MLS (RESO Web API) ----------

const SELECT = [
  "ListingKey",
  "ListingId",
  "StandardStatus",
  "ListPrice",
  "UnparsedAddress",
  "City",
  "StateOrProvince",
  "PostalCode",
  "PropertyType",
  "BedroomsTotal",
  "BathroomsTotalInteger",
  "LivingArea",
  "LotSizeAcres",
  "YearBuilt",
  "Latitude",
  "Longitude",
  "PublicRemarks",
  "ListAgentFullName",
  "ListOfficeName",
  "ListOfficePhone",
  "ListOfficeMlsId",
  "ModificationTimestamp",
  "InternetEntireListingDisplayYN",
  "InternetAddressDisplayYN",
].join(",");

type ResoRow = Record<string, unknown> & { Media?: { MediaURL?: string; Order?: number; ImageWidth?: number; ImageHeight?: number }[] };

/** Photo expansion, most specific first: some servers don't accept options inside $expand. */
const MEDIA_EXPANDS = ["Media($select=MediaURL,Order,ImageWidth,ImageHeight;$orderby=Order)", "Media"];

async function leraQuery({ filter, top, skip, orderby }: { filter: string; top: number; skip: number; orderby?: string }) {
  let lastStatus = 0;
  for (const expand of MEDIA_EXPANDS) {
    const params = new URLSearchParams({
      $filter: filter,
      $top: String(top),
      $skip: String(skip),
      $select: SELECT,
      $expand: expand,
      $count: "true",
    });
    if (orderby) params.set("$orderby", orderby);
    const res = await fetch(`${process.env.LERA_RESO_URL!.replace(/\/$/, "")}/Property?${params}`, {
      headers: { Authorization: `Bearer ${process.env.LERA_RESO_TOKEN}`, Accept: "application/json" },
      next: { revalidate: REVALIDATE_SECONDS, tags: ["lera"] },
    });
    if (res.ok) {
      const data = (await res.json()) as { value: ResoRow[]; "@odata.count"?: number };
      // Keep photos in order even when the server ignored the nested $orderby
      for (const row of data.value) row.Media?.sort((a, b) => (a.Order ?? 0) - (b.Order ?? 0));
      return data;
    }
    lastStatus = res.status;
    if (res.status !== 400) break;
  }
  throw new Error(`LERA feed request failed (${lastStatus})`);
}

const LERA_SORTS: Record<SortKey, string> = {
  newest: "OnMarketDate desc",
  "price-asc": "ListPrice asc",
  "price-desc": "ListPrice desc",
  size: "LivingArea desc",
};

const titleCase = (s: string) =>
  s
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/(^|[\s-])([a-z])/g, (_, sep: string, c: string) => sep + c.toUpperCase());

async function searchLera(f: ListingFilters, oursOnly = false): Promise<ListingResults> {
  const q = (s: string) => `'${s.replace(/'/g, "''")}'`;
  const clauses = [DISPLAY_FILTER];
  if (oursOnly) clauses.push(`ListOfficeMlsId eq ${q(process.env.LERA_OFFICE_MLS_ID!)}`);
  // A typed city or ZIP. Matched exactly (some MLS servers don't support text functions like contains or tolower):
  // a five-digit ZIP, one of our named areas (Stone Oak, St. Hedwig…), or a city name in title case.
  const area = f.area?.trim();
  const typedPlace = area && !/^\d{5}$/.test(area) ? findPlaceByName(area) : undefined;
  if (area && /^\d{5}$/.test(area)) clauses.push(`PostalCode eq ${q(area)}`);
  else if (typedPlace && !f.place) f = { ...f, place: typedPlace };
  else if (area) clauses.push(`City eq ${q(titleCase(area))}`);
  if (f.place) {
    const either = [...f.place.cities.map((c) => `City eq ${q(c)}`), ...f.place.zips.map((z) => `PostalCode eq ${q(z)}`)];
    if (either.length) clauses.push(`(${either.join(" or ")})`);
  }
  if (f.minPrice) clauses.push(`ListPrice ge ${f.minPrice}`);
  if (f.maxPrice) clauses.push(`ListPrice le ${f.maxPrice}`);
  if (f.beds) clauses.push(`BedroomsTotal ge ${f.beds}`);
  if (f.baths) clauses.push(`BathroomsTotalInteger ge ${f.baths}`);
  if (f.type) clauses.push(`PropertyType eq ${q(f.type)}`);
  if (f.minSqft) clauses.push(`LivingArea ge ${f.minSqft}`);
  if (f.minAcres) clauses.push(`LotSizeAcres ge ${f.minAcres}`);
  if (f.minYear) clauses.push(`YearBuilt ge ${f.minYear}`);

  const page = Math.max(1, f.page ?? 1);
  const query = { filter: clauses.join(" and "), top: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE };
  // Not every feed supports every sort field; fall back to most recently updated
  const data = await leraQuery({ ...query, orderby: LERA_SORTS[f.sort ?? "newest"] }).catch(() =>
    leraQuery({ ...query, orderby: "ModificationTimestamp desc" }),
  );
  const listings = data.value.filter(allowed).map(fromReso).filter(displayable);
  return {
    listings,
    total: data["@odata.count"] ?? listings.length,
    page,
    pageSize: PAGE_SIZE,
    source: "lera",
    fetchedAt: new Date().toISOString(),
  };
}

function fromReso(r: ResoRow): Listing {
  const str = (k: string) => (typeof r[k] === "string" ? (r[k] as string) : undefined);
  const num = (k: string) => (typeof r[k] === "number" ? (r[k] as number) : undefined);
  const ours = Boolean(process.env.LERA_OFFICE_MLS_ID) && str("ListOfficeMlsId") === process.env.LERA_OFFICE_MLS_ID;
  return {
    ListingKey: str("ListingKey") ?? "",
    ListingId: str("ListingId"),
    StandardStatus: str("StandardStatus") ?? "",
    ListPrice: num("ListPrice") ?? 0,
    // Hide the address when the seller withheld it (MLS rule 18.2.3)
    UnparsedAddress: r.InternetAddressDisplayYN === false ? null : (str("UnparsedAddress") ?? null),
    City: str("City") ?? "",
    StateOrProvince: str("StateOrProvince") ?? "TX",
    PostalCode: str("PostalCode") ?? "",
    PropertyType: str("PropertyType") ?? "",
    BedroomsTotal: num("BedroomsTotal"),
    BathroomsTotalInteger: num("BathroomsTotalInteger"),
    LivingArea: num("LivingArea"),
    LotSizeAcres: num("LotSizeAcres"),
    YearBuilt: num("YearBuilt"),
    Latitude: num("Latitude"),
    Longitude: num("Longitude"),
    PublicRemarks: str("PublicRemarks"),
    ListAgentFullName: str("ListAgentFullName"),
    ListOfficeName: str("ListOfficeName"),
    ListOfficePhone: str("ListOfficePhone"),
    ModificationTimestamp: str("ModificationTimestamp"),
    Media: (r.Media ?? [])
      .filter((m) => m.MediaURL)
      .map((m) => ({ url: m.MediaURL!, width: m.ImageWidth, height: m.ImageHeight })),
    isOurs: ours,
  };
}

/** Checked again here in case a server ignores part of the filter. */
const allowed = (r: ResoRow) => r.InternetEntireListingDisplayYN !== false;

function displayable(l: Listing) {
  return Boolean(l.ListingKey) && DISPLAY_STATUSES.includes(l.StandardStatus);
}

// ---------- The team's own listings from site content ----------

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function siteListings(): Listing[] {
  return site.listings.map((l) => {
    const [, city = "", state = "TX", zip = ""] = l.city.match(/^(.*?),\s*([A-Z]{2})\s*(\d{5})?$/) ?? [];
    const n = (re: RegExp) => {
      const m = l.details.join(" ").match(re);
      return m ? Number(m[1].replace(/,/g, "")) : undefined;
    };
    return {
      ListingKey: slug(`${l.address} ${zip}`),
      StandardStatus: "Active",
      ListPrice: Number(l.price.replace(/[^0-9.]/g, "")),
      UnparsedAddress: l.address,
      City: city,
      StateOrProvince: state,
      PostalCode: zip,
      PropertyType: l.type === "Lot" ? "Land" : "Residential",
      BedroomsTotal: n(/([\d.]+)\s*bd/),
      BathroomsTotalInteger: n(/([\d.]+)\s*ba/),
      LivingArea: n(/([\d,]+)\s*sqft/),
      PublicRemarks: l.highlight,
      Latitude: l.lat,
      Longitude: l.lng,
      ListAgentFullName: site.brokerage.agent,
      ListOfficeName: site.name,
      ListOfficePhone: site.contact.phoneDisplay,
      Media: [{ url: l.image.src, width: l.image.width, height: l.image.height }],
      isOurs: true,
    };
  });
}

/** The site only holds the team's own listings, so every result here is theirs. */
function searchSite(f: ListingFilters): ListingResults {
  const area = f.area?.trim().toLowerCase();
  const inPlace = (l: Listing) => !f.place || f.place.cities.includes(l.City) || f.place.zips.includes(l.PostalCode);
  const listings = siteListings().filter(
    (l) =>
      inPlace(l) &&
      (!area || l.City.toLowerCase().includes(area) || l.PostalCode === area) &&
      (!f.minPrice || l.ListPrice >= f.minPrice) &&
      (!f.maxPrice || l.ListPrice <= f.maxPrice) &&
      (!f.beds || (l.BedroomsTotal ?? 0) >= f.beds) &&
      (!f.baths || (l.BathroomsTotalInteger ?? 0) >= f.baths) &&
      (!f.type || l.PropertyType === f.type) &&
      (!f.minSqft || (l.LivingArea ?? 0) >= f.minSqft) &&
      (!f.minAcres || (l.LotSizeAcres ?? 0) >= f.minAcres) &&
      (!f.minYear || (l.YearBuilt ?? 0) >= f.minYear),
  );
  const by: Record<SortKey, (a: Listing, b: Listing) => number> = {
    newest: () => 0,
    "price-asc": (a, b) => a.ListPrice - b.ListPrice,
    "price-desc": (a, b) => b.ListPrice - a.ListPrice,
    size: (a, b) => (b.LivingArea ?? 0) - (a.LivingArea ?? 0),
  };
  listings.sort(by[f.sort ?? "newest"]);
  return { listings, total: listings.length, page: 1, pageSize: PAGE_SIZE, source: "site" };
}
