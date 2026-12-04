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

/** Map pin and card color for each region */
export const REGION_COLORS: Record<string, string> = {
  "San Antonio": "#002868",
  "North San Antonio": "#C80000",
  "Northwest San Antonio": "#0f766e",
  "Texas Hill Country": "#15803d",
  "Northeast & I-35 Corridor": "#7c3aed",
  "West & Southwest": "#b45309",
  "South & Southeast": "#475569",
};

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

/**
 * Approximate center of each area, for the Explore Communities map. Town
 * centers, not boundaries; Stone Oak is the 281/1604 area.
 */
export const PLACE_COORDS: Record<string, [number, number]> = {
  "san-antonio": [29.4241, -98.4936],
  "castle-hills": [29.523, -98.5197],
  "balcones-heights": [29.4888, -98.5486],
  "alamo-heights": [29.4847, -98.4658],
  "olmos-park": [29.4769, -98.4847],
  "terrell-hills": [29.4799, -98.4492],
  "stone-oak": [29.6385, -98.4747],
  "shavano-park": [29.5866, -98.5539],
  "hollywood-park": [29.6008, -98.4847],
  "hill-country-village": [29.5824, -98.4919],
  helotes: [29.578, -98.6897],
  "leon-valley": [29.4952, -98.6186],
  boerne: [29.7947, -98.732],
  "fair-oaks-ranch": [29.7458, -98.6431],
  bulverde: [29.7438, -98.4531],
  "spring-branch": [29.8619, -98.4031],
  "canyon-lake": [29.8752, -98.2625],
  bergheim: [29.8366, -98.5856],
  fischer: [29.9655, -98.265],
  blanco: [30.0977, -98.4214],
  comfort: [29.9677, -98.905],
  "pipe-creek": [29.7272, -98.9286],
  lakehills: [29.6044, -98.9431],
  bandera: [29.7266, -99.0737],
  fredericksburg: [30.2752, -98.872],
  kerrville: [30.0474, -99.1403],
  "johnson-city": [30.2768, -98.4103],
  wimberley: [29.9974, -98.0986],
  schertz: [29.5522, -98.2697],
  cibolo: [29.5616, -98.2267],
  selma: [29.5844, -98.3053],
  "universal-city": [29.548, -98.2911],
  "live-oak": [29.5652, -98.3364],
  converse: [29.518, -98.3161],
  "garden-ridge": [29.6347, -98.3053],
  marion: [29.5733, -98.1428],
  "new-braunfels": [29.703, -98.1245],
  seguin: [29.5688, -97.9647],
  mcqueeney: [29.5919, -98.0447],
  "santa-clara": [29.594, -98.163],
  windcrest: [29.5155, -98.3803],
  kirby: [29.4633, -98.3856],
  castroville: [29.3555, -98.8786],
  lytle: [29.233, -98.7964],
  "la-coste": [29.3083, -98.8128],
  natalia: [29.1897, -98.8625],
  devine: [29.1394, -98.9031],
  hondo: [29.3475, -99.1414],
  elmendorf: [29.2561, -98.3325],
  floresville: [29.1336, -98.1561],
  "la-vernia": [29.3561, -98.1153],
  adkins: [29.3591, -98.2645],
  "st-hedwig": [29.4144, -98.1997],
  "china-grove": [29.3866, -98.3497],
  stockdale: [29.2366, -97.96],
  poth: [29.0716, -98.0814],
  pleasanton: [28.9672, -98.4786],
  jourdanton: [28.918, -98.5464],
  somerset: [29.2266, -98.658],
  "von-ormy": [29.2869, -98.6467],
  atascosa: [29.2752, -98.738],
};

export const getSearchPlace = (slug: string) => searchPlaces.find((p) => p.slug === slug);

/** A named area from what someone typed, e.g. "stone oak" or "saint hedwig", ignoring case and periods. */
export function findPlaceByName(typed: string) {
  const norm = (s: string) => s.toLowerCase().replace(/\./g, "").replace(/\s+/g, " ").trim();
  const t = norm(typed);
  return searchPlaces.find((p) => norm(p.name) === t || p.cities.some((c) => norm(c) === t));
}

/** Search places grouped by region, in REGIONS order. */
export const placesByRegion = () =>
  REGIONS.map((region) => ({ region, places: searchPlaces.filter((p) => p.region === region) })).filter((g) => g.places.length);
