"use client";

import { useEffect, useState } from "react";
import { getAllCities } from "@/services/cityService";
import { getFlagUrl } from "@/lib/countryUtils";
import { getLocalTime } from "@/lib/timeUtils";
import type { City } from "@/types";
import Link from "next/link";

import Image from "next/image";

function getCityOfTheDay(cities: City[]): City | null {
  if (!cities.length) return null;
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  return cities[dayOfYear % cities.length];
}

export default function CityOfTheDay() {
  const [city, setCity] = useState<City | null>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    getAllCities().then(cities => {
      const cotd = getCityOfTheDay(cities);
      if (cotd) {
        setCity(cotd);
        setTime(getLocalTime(cotd.timezone));
      }
    });
  }, []);

  useEffect(() => {
    if (!city) return;
    const interval = setInterval(() => setTime(getLocalTime(city.timezone)), 1000);
    return () => clearInterval(interval);
  }, [city]);

  if (!city) return null;

  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(79,124,255,0.08), rgba(124,58,237,0.08))",
      border: "1px solid var(--border-accent)",
      borderRadius: "var(--radius-xl)", padding: 32,
      position: "relative", overflow: "hidden",
      animation: "fadeInUp 0.6s ease both",
    }}>
      <div style={{
        position: "absolute", top: -40, right: -40, width: 200, height: 200,
        borderRadius: "50%", background: "radial-gradient(circle, rgba(79,124,255,0.1) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
        <span style={{ fontSize: 18 }}>🌟</span>
        <span style={{ fontSize: 12, fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--accent-primary)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          City of the Day
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
         <Image
  src={getFlagUrl(city.country, "w80")}
  alt={city.country}
  width={56}
  height={38}
  style={{ objectFit: "cover", borderRadius: 8, border: "1px solid var(--border)" }}
/>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(24px, 4vw, 36px)", letterSpacing: "-0.03em", marginBottom: 4 }}>{city.name}</h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>{city.country}</p>
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>Local Time</div>
            <div style={{ fontSize: 22, fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>{time}</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>Population</div>
            <div style={{ fontSize: 22, fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.02em" }}>{(city.population / 1000000).toFixed(1)}M</div>
          </div>
        </div>

        <Link href={`/city/${city.id}`} style={{ textDecoration: "none" }}>
          <button className="btn-primary" style={{ padding: "12px 24px" }}>
            <span>Explore Today's City →</span>
          </button>
        </Link>
      </div>
    </div>
  );
}