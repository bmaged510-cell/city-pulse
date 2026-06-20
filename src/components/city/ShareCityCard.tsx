"use client";

import { useState } from "react";
import { getFlagUrl } from "@/lib/countryUtils";
import type { City, WeatherData } from "@/types";
import { toast } from "sonner";

interface ShareCityCardProps {
  city: City;
  weather: WeatherData | null;
  time: string;
  busyness: number;
}

export default function ShareCityCard({ city, weather, time, busyness }: ShareCityCardProps) {
  const [sharing, setSharing] = useState(false);

  const handleShare = async () => {
    setSharing(true);
    try {
      const shareData = {
        title: `${city.name} — CityPulse`,
        text: `🌍 ${city.name}, ${city.country}\n⏰ Local time: ${time}\n👥 Population: ${(city.population / 1000000).toFixed(1)}M${weather ? `\n🌤️ Weather: ${weather.temp}°C, ${weather.description}` : ""}\n\nExplore on CityPulse!`,
        url: window.location.href,
      };

      if (navigator.share) {
        await navigator.share(shareData);
        toast.success("Shared successfully! 🎉");
      } else {
        await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
        toast.success("City info copied to clipboard! 📋");
      }
    } catch { }
    setSharing(false);
  };

  return (
    <button
      onClick={handleShare}
      disabled={sharing}
      style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: "10px 16px", background: "var(--bg-card)",
        border: "1px solid var(--border)", borderRadius: "var(--radius-md)",
        color: "var(--text-secondary)", fontSize: 13,
        fontFamily: "var(--font-display)", fontWeight: 600,
        cursor: sharing ? "not-allowed" : "pointer", transition: "all 0.2s",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-accent)"; e.currentTarget.style.color = "var(--accent-primary)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" />
      </svg>
      {sharing ? "Sharing..." : "Share City"}
    </button>
  );
}