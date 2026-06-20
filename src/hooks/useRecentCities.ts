import { useEffect, useState } from "react";
import type { City } from "@/types";

const KEY = "citypulse_recent";
const MAX = 5;

export function useRecentCities() {
  const [recentCities, setRecentCities] = useState<City[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored) setRecentCities(JSON.parse(stored));
    } catch { }
  }, []);

  const addRecentCity = (city: City) => {
    try {
      const stored = localStorage.getItem(KEY);
      const current: City[] = stored ? JSON.parse(stored) : [];
      const filtered = current.filter(c => c.id !== city.id);
      const updated = [city, ...filtered].slice(0, MAX);
      localStorage.setItem(KEY, JSON.stringify(updated));
      setRecentCities(updated);
    } catch { }
  };

  const clearRecentCities = () => {
    localStorage.removeItem(KEY);
    setRecentCities([]);
  };

  return { recentCities, addRecentCity, clearRecentCities };
}