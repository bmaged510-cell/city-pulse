import { useState } from "react";
import type { WeatherData } from "@/types";

export function useCityWeather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  const fetchWeather = async (lat: number, lng: number) => {
    try {
      const res = await fetch(`/api/weather?lat=${lat}&lng=${lng}`);
      const data = await res.json();
      if (!data.error) setWeather(data);
    } catch { }
  };

  return { weather, fetchWeather };
}