import type { PlaceFilter } from "@/lib/listingFormat";

/**
 * Area search pages at /homes-for-sale/<slug>. Each matches listings by city
 * name OR ZIP code, so a page can cover an area that isn't its own city (Stone
 * Oak is part of San Antonio). Check the matches once the LERA feed is live:
 * the MLS may record some cities differently.
 *
 * Towns match on their own city name only. A ZIP is added only when it sits
 * wholly inside the town, since most ZIPs here cross town lines.
 * Neighborhoods inside San Antonio (Alamo Ranch, Rogers Ranch…) are added once
 * the feed is live, so they can match on the MLS subdivision names.
 */
export const REGIONS = [
  "San Antonio",
  "North San Antonio",
  "Northwest San Antonio",
  "Texas Hill Country",
  "Northeast & I-35 Corridor",
  "West & Southwest",
  "South & Southeast",
] as const;

export type Region = (typeof REGIONS)[number];

export type SearchPlace = PlaceFilter & {
  slug: string;
  region: Region;
  /** The matching area guide at /areas/<slug>, if there is one */
  areaGuide?: string;
};

/** A town matched on its city name; `also` lists other spellings the MLS may use. */
const town = (region: Region, name: string, also: string[] = []): SearchPlace => ({
  slug: name
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/[^a-z0-9]+/g, "-"),
  name,
  region,
  cities: [name, ...also],
  zips: [],
});

export const searchPlaces: SearchPlace[] = [
  // San Antonio
  { slug: "san-antonio", name: "San Antonio", region: "San Antonio", cities: ["San Antonio"], zips: [] },
  town("San Antonio", "Castle Hills"),
  town("San Antonio", "Balcones Heights"),
  { slug: "alamo-heights", name: "Alamo Heights", region: "San Antonio", cities: ["Alamo Heights"], zips: ["78209"], areaGuide: "alamo-heights" },
  town("San Antonio", "Olmos Park"),
  town("San Antonio", "Terrell Hills"),

  // North San Antonio
  { slug: "stone-oak", name: "Stone Oak", region: "North San Antonio", cities: [], zips: ["78258", "78260"], areaGuide: "stone-oak" },
  town("North San Antonio", "Shavano Park"),
  town("North San Antonio", "Hollywood Park"),
  town("North San Antonio", "Hill Country Village"),

  // Northwest San Antonio
  { slug: "helotes", name: "Helotes", region: "Northwest San Antonio", cities: ["Helotes"], zips: ["78023"], areaGuide: "helotes" },
  town("Northwest San Antonio", "Leon Valley"),

  // Texas Hill Country
  { slug: "boerne", name: "Boerne", region: "Texas Hill Country", cities: ["Boerne"], zips: ["78006", "78015"], areaGuide: "boerne" },
  town("Texas Hill Country", "Fair Oaks Ranch"),
  town("Texas Hill Country", "Bulverde"),
  town("Texas Hill Country", "Spring Branch"),
  { slug: "canyon-lake", name: "Canyon Lake", region: "Texas Hill Country", cities: ["Canyon Lake"], zips: ["78133"], areaGuide: "canyon-lake" },
  town("Texas Hill Country", "Bergheim"),
  town("Texas Hill Country", "Fischer"),
  town("Texas Hill Country", "Blanco"),
  town("Texas Hill Country", "Comfort"),
  town("Texas Hill Country", "Pipe Creek"),
  town("Texas Hill Country", "Lakehills"),
  town("Texas Hill Country", "Bandera"),
  town("Texas Hill Country", "Fredericksburg"),
  town("Texas Hill Country", "Kerrville"),
  town("Texas Hill Country", "Johnson City"),
  town("Texas Hill Country", "Wimberley"),

  // Northeast & I-35 Corridor
  { slug: "schertz", name: "Schertz", region: "Northeast & I-35 Corridor", cities: ["Schertz"], zips: ["78154"], areaGuide: "schertz" },
  { slug: "cibolo", name: "Cibolo", region: "Northeast & I-35 Corridor", cities: ["Cibolo"], zips: ["78108"] },
  town("Northeast & I-35 Corridor", "Selma"),
  town("Northeast & I-35 Corridor", "Universal City"),
  town("Northeast & I-35 Corridor", "Live Oak"),
  town("Northeast & I-35 Corridor", "Converse"),
  town("Northeast & I-35 Corridor", "Garden Ridge"),
  town("Northeast & I-35 Corridor", "Marion"),
  town("Northeast & I-35 Corridor", "New Braunfels"),
  { slug: "seguin", name: "Seguin", region: "Northeast & I-35 Corridor", cities: ["Seguin"], zips: ["78155"] },
  town("Northeast & I-35 Corridor", "McQueeney"),
  town("Northeast & I-35 Corridor", "Santa Clara"),
  town("Northeast & I-35 Corridor", "Windcrest"),
  town("Northeast & I-35 Corridor", "Kirby"),

  // West & Southwest
  town("West & Southwest", "Castroville"),
  { slug: "lytle", name: "Lytle", region: "West & Southwest", cities: ["Lytle"], zips: ["78052"] },
  town("West & Southwest", "La Coste", ["LaCoste"]),
  town("West & Southwest", "Natalia"),
  town("West & Southwest", "Devine"),
  town("West & Southwest", "Hondo"),

  // South & Southeast
  town("South & Southeast", "Elmendorf"),
  town("South & Southeast", "Floresville"),
  town("South & Southeast", "La Vernia"),
  town("South & Southeast", "Adkins"),
  town("South & Southeast", "St. Hedwig", ["Saint Hedwig"]),
  town("South & Southeast", "China Grove"),
  town("South & Southeast", "Stockdale"),
  town("South & Southeast", "Poth"),
  town("South & Southeast", "Pleasanton"),
  town("South & Southeast", "Jourdanton"),
  town("South & Southeast", "Somerset"),
  town("South & Southeast", "Von Ormy"),
  town("South & Southeast", "Atascosa"),
];

export const getSearchPlace = (slug: string) => searchPlaces.find((p) => p.slug === slug);

/** Search places grouped by region, in REGIONS order. */
export const placesByRegion = () =>
  REGIONS.map((region) => ({ region, places: searchPlaces.filter((p) => p.region === region) })).filter((g) => g.places.length);
