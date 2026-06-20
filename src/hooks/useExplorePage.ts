import { useEffect, useState } from "react";
import { getAllCities } from "@/services/cityService";
import type { City } from "@/types";

export const CONTINENTS: Record<string, string[]> = {
  "All": [],
  "Africa": ["Egypt", "Nigeria", "Kenya", "South Africa", "Morocco", "Tunisia"],
  "Asia": ["UAE", "Japan", "Singapore", "Saudi Arabia", "Turkey", "India", "China", "South Korea", "Thailand", "Indonesia", "Malaysia", "Philippines", "Vietnam", "Pakistan", "Kuwait", "Qatar", "Oman", "Lebanon", "Jordan", "Hong Kong", "Taiwan"],
  "Europe": ["UK", "France", "Germany", "Netherlands", "Italy", "Austria", "Czech Republic", "Poland", "Sweden", "Norway", "Denmark", "Finland", "Greece", "Portugal", "Belgium", "Switzerland", "Russia"],
  "Americas": ["USA", "Brazil", "Argentina", "Chile", "Colombia", "Peru", "Mexico", "Canada"],
  "Oceania": ["Australia", "New Zealand"],
};

export function useExplorePage() {
  const [cities, setCities] = useState<City[]>([]);
  const [filtered, setFiltered] = useState<City[]>([]);
  const [search, setSearch] = useState("");
  const [activeContinent, setActiveContinent] = useState("All");
  const [sortBy, setSortBy] = useState<"population" | "name">("population");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllCities().then(data => {
      setCities(data);
      setFiltered(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let result = [...cities];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q));
    }
    if (activeContinent !== "All") {
      const countries = CONTINENTS[activeContinent] || [];
      result = result.filter(c => countries.includes(c.country));
    }
    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      result.sort((a, b) => b.population - a.population);
    }
    setFiltered(result);
  }, [search, activeContinent, sortBy, cities]);

  return { cities, filtered, search, setSearch, activeContinent, setActiveContinent, sortBy, setSortBy, loading };
}