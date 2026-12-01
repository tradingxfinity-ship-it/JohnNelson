"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";
import { listingTitle, shortPrice, type Listing } from "@/lib/listingFormat";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Price pins for search results. Loaded only in the browser (see ListingsMap). */
export default function ListingsMapClient({ listings }: { listings: Listing[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const pinned = listings.filter((l) => l.Latitude != null && l.Longitude != null);
  const key = pinned.map((l) => l.ListingKey).join("|");

  useEffect(() => {
    if (!ref.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const map = L.map(ref.current, { scrollWheelZoom: false, zoomAnimation: !reduceMotion, fadeAnimation: !reduceMotion, markerZoomAnimation: !reduceMotion });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 17,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const bounds = L.latLngBounds([]);
    for (const l of pinned) {
      const at: [number, number] = [l.Latitude!, l.Longitude!];
      const icon = L.divIcon({
        className: "",
        html: `<span class="price-pin${l.isOurs ? " price-pin-ours" : ""}">${esc(shortPrice(l.ListPrice))}</span>`,
        iconSize: undefined,
      });
      const href = `/homes/${encodeURIComponent(l.ListingKey)}`;
      L.marker(at, { icon, title: `${listingTitle(l)}, ${shortPrice(l.ListPrice)}`, keyboard: true })
        .bindPopup(
          `<a href="${href}" class="price-pin-popup"><strong>${esc(shortPrice(l.ListPrice))}</strong><br>${esc(listingTitle(l))}<br>${esc(l.City)}</a>`,
          { closeButton: false },
        )
        .addTo(map);
      bounds.extend(at);
    }
    const fit = () => {
      if (bounds.isValid()) map.fitBounds(bounds, { padding: [48, 48], maxZoom: 13 });
      else map.setView([29.5, -98.5], 9);
    };
    fit();
    // The map can start hidden (the List tab on phones); resize and refit once it's shown
    let wasHidden = ref.current.clientWidth === 0;
    const observer = new ResizeObserver(([entry]) => {
      const hidden = entry.contentRect.width === 0;
      map.invalidateSize();
      if (wasHidden && !hidden) fit();
      wasHidden = hidden;
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      map.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return <div ref={ref} className="h-full w-full" />;
}
