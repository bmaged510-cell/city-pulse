import { useEffect, useState } from "react";
import { getAllCities } from "@/services/cityService";
import { getWeather } from "@/services/weatherService";
import { getLocalTime } from "@/lib/timeUtils";
import type { City, WeatherData } from "@/types";

export interface CityCompareData {
  city: City;
  weather: WeatherData | null;
  time: string;
  busyness: number;
  activeUsers: number;
}

export function useComparePage() {
  const [cities, setCities] = useState<City[]>([]);
  const [cityA, setCityA] = useState<City | null>(null);
  const [cityB, setCityB] = useState<City | null>(null);
  const [dataA, setDataA] = useState<CityCompareData | null>(null);
  const [dataB, setDataB] = useState<CityCompareData | null>(null);
  const [search, setSearch] = useState({ a: "", b: "" });
  const [showDropdown, setShowDropdown] = useState({ a: false, b: false });

  useEffect(() => { getAllCities().then(setCities); }, []);

  useEffect(() => { if (cityA) fetchCityData(cityA, "a"); }, [cityA]);
  useEffect(() => { if (cityB) fetchCityData(cityB, "b"); }, [cityB]);

  const fetchCityData = async (city: City, slot: "a" | "b") => {
    const weather = await getWeather(city.lat, city.lng);
    const data: CityCompareData = {
      city, weather,
      time: getLocalTime(city.timezone),
      busyness: Math.floor(Math.random() * 60) + 20,
      activeUsers: Math.floor(Math.random() * 800) + 100,
    };
    if (slot === "a") setDataA(data);
    else setDataB(data);
  };

  const filteredCities = (slot: "a" | "b") => {
    const q = search[slot].toLowerCase();
    if (!q) return cities.slice(0, 8);
    return cities.filter(c => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)).slice(0, 8);
  };

  return {
    cities, cityA, setCityA, cityB, setCityB,
    dataA, dataB, search, setSearch, showDropdown, setShowDropdown, filteredCities,
  };
}