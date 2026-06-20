import { useEffect, useState } from "react";
import { getAllCities } from "@/services/cityService";
import { useDebounce } from "@/hooks/useDebounce";
import { useRecentCities } from "@/hooks/useRecentCities";
import type { City } from "@/types";

const ANIMATED_CITIES = ["Cairo", "Tokyo", "New York", "London", "Dubai", "Paris", "Berlin", "Singapore"];

export function useHomePage() {
  const [cities, setCities] = useState<City[]>([]);
  const [citiesLoading, setCitiesLoading] = useState(true);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [filtered, setFiltered] = useState<City[]>([]);
  const [cityIndex, setCityIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const { recentCities } = useRecentCities();

  useEffect(() => {
    getAllCities().then(data => {
      setCities(data);
      setFiltered(data);
      setCitiesLoading(false);
    });
  }, []);

  useEffect(() => {
    const current = ANIMATED_CITIES[cityIndex];
    let timeout: NodeJS.Timeout;
    if (!isDeleting && displayText.length < current.length) {
      timeout = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), 100);
    } else if (!isDeleting && displayText.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => setDisplayText(current.slice(0, displayText.length - 1)), 60);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setCityIndex(i => (i + 1) % ANIMATED_CITIES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, cityIndex]);

  useEffect(() => {
    if (!debouncedSearch.trim()) { setFiltered(cities); return; }
    const q = debouncedSearch.toLowerCase();
    setFiltered(cities.filter(c => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)));
  }, [debouncedSearch, cities]);

  const featuredCities = cities.slice(0, 6);

return {
  cities, citiesLoading, search, setSearch,
  filtered, displayText, recentCities, featuredCities,
};
}