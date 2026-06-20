import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { getLocalTime, getLocalDate } from "@/lib/timeUtils";
import { useRealtimeMoments, useRealtimeActiveUsers } from "@/hooks/useRealtime";
import { useRecentCities } from "@/hooks/useRecentCities";
import { useCityWeather } from "@/hooks/useCityWeather";
import { useCityItinerary } from "@/hooks/useCityItinerary";
import type { City } from "@/types";

export function useCityPage() {
  const params = useParams();
  const [city, setCity] = useState<City | null>(null);
  const [loading, setLoading] = useState(true);
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "map" | "itinerary" | "moments">("overview");
  const [busyness] = useState(Math.floor(Math.random() * 60) + 20);

  const { weather, fetchWeather } = useCityWeather();
  const { itinerary, itineraryLoading, generateItinerary } = useCityItinerary();
  const { moments } = useRealtimeMoments(params.id as string);
  const realtimeUsers = useRealtimeActiveUsers(params.id as string);
  const { addRecentCity } = useRecentCities();

  useEffect(() => {
    if (!params.id) return;
    supabase.from("cities").select("*").eq("id", params.id).single().then(({ data }) => {
      if (data) {
        setCity(data);
        setTime(getLocalTime(data.timezone));
        setDate(getLocalDate(data.timezone));
        fetchWeather(data.lat, data.lng);
        addRecentCity(data);
      }
      setLoading(false);
    });
  }, [params.id]);

  useEffect(() => {
    if (!city) return;
    const interval = setInterval(() => {
      setTime(getLocalTime(city.timezone));
      setDate(getLocalDate(city.timezone));
    }, 1000);
    return () => clearInterval(interval);
  }, [city]);

  const handleTabChange = (tab: "overview" | "map" | "itinerary" | "moments") => {
    setActiveTab(tab);
    if (tab === "itinerary" && itinerary.length === 0 && city) {
      generateItinerary(city.name, city.country, city.timezone, city.population, time, weather);
    }
  };

  const handleRegenerateItinerary = () => {
    if (!city) return;
    generateItinerary(city.name, city.country, city.timezone, city.population, time, weather);
  };

  return {
    city, loading, time, date, weather,
    itinerary, itineraryLoading,
    moments, realtimeUsers, busyness,
    activeTab, handleTabChange, handleRegenerateItinerary,
  };
}