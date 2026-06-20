import type { WeatherData } from "@/types";

export async function getWeather(lat: number, lng: number): Promise<WeatherData | null> {
  try {
    const res = await fetch(`/api/weather?lat=${lat}&lng=${lng}`);
    const data = await res.json();
    if (data.error) return null;
    return data;
  } catch { return null; }
}

export function getWeatherIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

export function getWeatherDescription(temp: number): string {
  if (temp < 0) return "Freezing";
  if (temp < 10) return "Cold";
  if (temp < 20) return "Cool";
  if (temp < 30) return "Warm";
  return "Hot";
}