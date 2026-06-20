import { useState } from "react";
import type { WeatherData, ItineraryStop } from "@/types";

export function useCityItinerary() {
  const [itinerary, setItinerary] = useState<ItineraryStop[]>([]);
  const [itineraryLoading, setItineraryLoading] = useState(false);

  const generateItinerary = async (
    city: string,
    country: string,
    timezone: string,
    population: number,
    time: string,
    weather: WeatherData | null
  ) => {
    setItineraryLoading(true);
    try {
      const res = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city, country, timezone, population, time, weather }),
      });
      const data = await res.json();
      if (data.itinerary) setItinerary(data.itinerary);
    } catch { }
    setItineraryLoading(false);
  };

  return { itinerary, itineraryLoading, generateItinerary };
}