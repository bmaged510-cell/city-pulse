import type { WeatherData } from "@/types";

export interface ItineraryStop {
  time: string;
  place: string;
  description: string;
  tip: string;
}

export async function generateItinerary(
  city: string,
  country: string,
  timezone: string,
  population: number,
  time: string,
  weather: WeatherData | null
): Promise<ItineraryStop[]> {
  const res = await fetch("/api/itinerary", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ city, country, timezone, population, time, weather }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.itinerary;
}