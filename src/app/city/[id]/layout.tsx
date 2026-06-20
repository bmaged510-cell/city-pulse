import type { Metadata } from "next";
import { getCityById } from "@/services/cityService";

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const city = await getCityById(params.id);
  if (!city) return { title: "City Not Found — CityPulse" };
  return {
    title: `${city.name}, ${city.country} — CityPulse`,
    description: `Explore ${city.name} live — real-time weather, crowd levels, AI itinerary, and moments from people on the ground.`,
    openGraph: {
      title: `${city.name} — Feel the Pulse`,
      description: `Discover what's happening in ${city.name} right now.`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${city.name} — CityPulse`,
      description: `Live data, weather, and AI itinerary for ${city.name}.`,
    },
  };
}

export default function CityLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}