"use client";

import dynamic from "next/dynamic";
import type { CommunityPin } from "./CommunityMapClient";

const MapView = dynamic(() => import("./CommunityMapClient"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-cloud" />,
});

/** The Explore Communities map. Leaflet needs the browser, so it loads client-side only. */
export function CommunityMap({ pins, regions }: { pins: CommunityPin[]; regions: string[] }) {
  return <MapView pins={pins} regions={regions} />;
}
