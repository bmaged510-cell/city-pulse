"use client";

import { useEffect, useRef } from "react";
import type { City } from "@/types";

interface WorldMapProps {
  cities: City[];
  onCityClick: (city: City) => void;
}

export default function WorldMap({ cities, onCityClick }: WorldMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    if (!mapRef.current) return;
    initializedRef.current = true;

    const initMap = async () => {
      const L = (await import("leaflet")).default;
      delete (L.Icon.Default.prototype as any)._getIconUrl;

      const map = L.map(mapRef.current!, {
        center: [20, 0],
        zoom: 2,
        zoomControl: true,
        minZoom: 2,
        maxZoom: 10,
      });

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: "© OpenStreetMap © CARTO",
        maxZoom: 19,
      }).addTo(map);

      cities.forEach(city => {
        const customIcon = L.divIcon({
          html: `
            <div style="position:relative;cursor:pointer;">
              <div style="
                width:12px;height:12px;
                background:linear-gradient(135deg,#4f7cff,#7c3aed);
                border-radius:50%;
                border:2px solid rgba(255,255,255,0.8);
                box-shadow:0 0 8px rgba(79,124,255,0.6);
              "></div>
              <div style="
                position:absolute;top:-2px;left:-2px;
                width:16px;height:16px;border-radius:50%;
                background:rgba(79,124,255,0.3);
                animation:ping 1.5s ease-out infinite;
              "></div>
            </div>
          `,
          className: "",
          iconSize: [12, 12],
          iconAnchor: [6, 6],
        });

        L.marker([city.lat, city.lng], { icon: customIcon })
          .addTo(map)
          .bindTooltip(`
            <div style="
              font-family:sans-serif;background:#111118;
              border:1px solid rgba(255,255,255,0.1);
              border-radius:8px;padding:8px 12px;color:white;
              font-size:13px;font-weight:600;
            ">
              ${city.name}, ${city.country}
              <div style="font-size:11px;color:#8888aa;font-weight:400;margin-top:2px;">
                ${(city.population / 1000000).toFixed(1)}M population
              </div>
            </div>
          `, { permanent: false, className: "custom-tooltip", offset: [10, 0] })
          .on("click", () => onCityClick(city));
      });

      mapInstanceRef.current = map;
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        initializedRef.current = false;
      }
    };
  }, []);

  return (
    <>
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <style>{`
        .custom-tooltip { background:transparent!important;border:none!important;box-shadow:none!important; }
        .custom-tooltip::before { display:none!important; }
        @keyframes ping {
          0% { transform:scale(1);opacity:0.8; }
          100% { transform:scale(3);opacity:0; }
        }
        .leaflet-container { background:#050508!important; }
      `}</style>
      <div ref={mapRef} style={{ width: "100%", height: "100%", background: "#050508" }} />
    </>
  );
}