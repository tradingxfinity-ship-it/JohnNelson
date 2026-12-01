import type { PlaceFilter } from "@/lib/listingFormat";

/**
 * Area search pages at /homes-for-sale/<slug>. Each matches listings by city
 * name OR ZIP code, so a page can cover an area that isn't its own city (Stone
 * Oak is part of San Antonio). Check the matches once the LERA feed is live:
 * the MLS may record some cities differently.
 */
export type SearchPlace = PlaceFilter & {
  slug: string;
  /** The matching area guide at /areas/<slug>, if there is one */
  areaGuide?: string;
};

export const searchPlaces: SearchPlace[] = [
  { slug: "san-antonio", name: "San Antonio", cities: ["San Antonio"], zips: [] },
  { slug: "stone-oak", name: "Stone Oak", cities: [], zips: ["78258", "78260"], areaGuide: "stone-oak" },
  { slug: "alamo-heights", name: "Alamo Heights", cities: ["Alamo Heights"], zips: ["78209"], areaGuide: "alamo-heights" },
  { slug: "shavano-park", name: "Shavano Park", cities: ["Shavano Park"], zips: [] },
  { slug: "castle-hills", name: "Castle Hills", cities: ["Castle Hills"], zips: [] },
  { slug: "helotes", name: "Helotes", cities: ["Helotes"], zips: ["78023"], areaGuide: "helotes" },
  { slug: "boerne", name: "Boerne", cities: ["Boerne"], zips: ["78006", "78015"], areaGuide: "boerne" },
  { slug: "schertz", name: "Schertz", cities: ["Schertz"], zips: ["78154"], areaGuide: "schertz" },
  { slug: "cibolo", name: "Cibolo", cities: ["Cibolo"], zips: ["78108"] },
  { slug: "seguin", name: "Seguin", cities: ["Seguin"], zips: ["78155"] },
  { slug: "lytle", name: "Lytle", cities: ["Lytle"], zips: ["78052"] },
  { slug: "canyon-lake", name: "Canyon Lake", cities: ["Canyon Lake"], zips: ["78133"], areaGuide: "canyon-lake" },
];

export const getSearchPlace = (slug: string) => searchPlaces.find((p) => p.slug === slug);
