"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useMemo, useRef, useState } from "react";
import { REGION_COLORS } from "@/content/searchPlaces";

export type CommunityPin = {
  slug: string;
  name: string;
  region: string;
  lat: number;
  lng: number;
  /** Has a community guide at /areas/<slug> */
  guide: boolean;
};


const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Every community on one map, colored by region. Region buttons zoom to that
 * region and fade the rest; each pin opens links to homes for sale and, where
 * there is one, the community guide. Loaded only in the browser.
 */
export default function CommunityMapClient({ pins, regions }: { pins: CommunityPin[]; regions: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const [active, setActive] = useState<string | null>(null);
  const counts = useMemo(() => Object.fromEntries(regions.map((r) => [r, pins.filter((p) => p.region === r).length])), [pins, regions]);

  // Build the map once
  useEffect(() => {
    if (!ref.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const map = L.map(ref.current, {
      scrollWheelZoom: false,
      zoomControl: false,
      // One-finger drags should scroll the page on phones; zoom buttons still work
      dragging: !touch,
      zoomAnimation: !reduceMotion,
      fadeAnimation: !reduceMotion,
      markerZoomAnimation: !reduceMotion,
    });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 16,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    // Label every pin once zoomed in; until then only the community guides are labeled
    const labelAll = () => ref.current?.classList.toggle("community-map-labels", map.getZoom() >= 10);
    map.on("zoomend", labelAll);

    for (const p of pins) {
      const color = REGION_COLORS[p.region] ?? "#002868";
      const icon = L.divIcon({
        className: "",
        html: `<span class="community-pin${p.guide ? " community-pin-guide" : ""}" style="--pin:${color}"><span class="community-pin-dot"></span><span class="community-pin-label">${esc(p.name)}</span></span>`,
        iconSize: undefined,
        iconAnchor: [9, 9],
      });
      const links = [
        `<a href="/homes-for-sale/${p.slug}" class="community-popup-link">Homes for sale →</a>`,
        p.guide ? `<a href="/areas/${p.slug}" class="community-popup-link community-popup-guide">Read the guide →</a>` : "",
      ].join("");
      const marker = L.marker([p.lat, p.lng], { icon, title: p.name, keyboard: true, riseOnHover: true })
        .bindPopup(
          `<div class="community-popup"><span class="community-popup-region" style="color:${color}">${esc(p.region)}</span><strong>${esc(p.name)}</strong>${links}</div>`,
          { closeButton: false, offset: [0, -4], autoPanPaddingTopLeft: [16, 72], autoPanPaddingBottomRight: [16, 16] },
        )
        .addTo(map);
      markersRef.current.set(p.slug, marker);
    }
    mapRef.current = map;
    map.fitBounds(L.latLngBounds(pins.map((p) => [p.lat, p.lng])), { paddingTopLeft: [30, 70], paddingBottomRight: [30, 30] });
    labelAll();

    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(ref.current);
    const markers = markersRef.current;
    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      markers.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Focus a region: zoom to it and fade the others
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const shown = active ? pins.filter((p) => p.region === active) : pins;
    for (const p of pins) {
      const el = markersRef.current.get(p.slug)?.getElement();
      if (!el) continue;
      el.style.opacity = !active || p.region === active ? "1" : "0.18";
      // Name every town in the chosen region
      el.classList.toggle("community-active", p.region === active);
    }
    map.closePopup();
    map.flyToBounds(L.latLngBounds(shown.map((p) => [p.lat, p.lng])), {
      paddingTopLeft: [40, 80],
      paddingBottomRight: [40, 40],
      maxZoom: 12,
      duration: 0.6,
    });
  }, [active, pins]);

  return (
    <div className="relative h-full w-full">
      <div ref={ref} className="community-map h-full w-full" />
      {/* Region filter, over the top of the map */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[500] p-3 sm:p-4">
        <div className="pointer-events-auto flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-pressed={active === null}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium shadow-sm ring-1 transition-colors ${
              active === null ? "bg-blue text-white ring-blue" : "bg-white/95 text-blue ring-line hover:ring-blue"
            }`}
          >
            All {pins.length}
          </button>
          {regions.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setActive(active === r ? null : r)}
              aria-pressed={active === r}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium shadow-sm ring-1 transition-colors ${
                active === r ? "bg-blue text-white ring-blue" : "bg-white/95 text-blue ring-line hover:ring-blue"
              }`}
            >
              <span aria-hidden className="h-2.5 w-2.5 rounded-full ring-2 ring-white" style={{ background: REGION_COLORS[r] }} />
              {r}
              <span className={active === r ? "text-white/70" : "text-slate"}>{counts[r]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
