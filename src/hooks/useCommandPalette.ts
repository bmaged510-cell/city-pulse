import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllCities } from "@/services/cityService";
import type { City } from "@/types";

export interface Command {
  id: string;
  label: string;
  description?: string;
  icon: string;
  action: () => void;
  category: "navigation" | "city" | "action";
}

export function useCommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cities, setCities] = useState<City[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    getAllCities().then(setCities);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(prev => !prev);
        setQuery("");
        setSelectedIndex(0);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const staticCommands: Command[] = [
    { id: "home", label: "Go Home", description: "Back to homepage", icon: "🏠", action: () => { router.push("/"); setOpen(false); }, category: "navigation" },
    { id: "explore", label: "Explore Cities", description: "Browse all cities", icon: "🌍", action: () => { router.push("/explore"); setOpen(false); }, category: "navigation" },
    { id: "map", label: "World Map", description: "Interactive globe", icon: "🗺️", action: () => { router.push("/map"); setOpen(false); }, category: "navigation" },
    { id: "compare", label: "Compare Cities", description: "Side by side analysis", icon: "⚖️", action: () => { router.push("/compare"); setOpen(false); }, category: "navigation" },
    { id: "assistant", label: "AI Assistant", description: "Chat with city expert", icon: "🤖", action: () => { router.push("/assistant"); setOpen(false); }, category: "navigation" },
    { id: "dashboard", label: "Dashboard", description: "Your stats & analytics", icon: "📊", action: () => { router.push("/dashboard"); setOpen(false); }, category: "navigation" },
    { id: "profile", label: "My Profile", description: "Account settings", icon: "👤", action: () => { router.push("/profile"); setOpen(false); }, category: "navigation" },
  ];

  const cityCommands: Command[] = cities
    .filter(city => city.name.toLowerCase().includes(query.toLowerCase()) || city.country.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 5)
    .map(city => ({
      id: `city-${city.id}`,
      label: city.name,
      description: `${city.country} · ${(city.population / 1000000).toFixed(1)}M pop.`,
      icon: "🏙",
      action: () => { router.push(`/city/${city.id}`); setOpen(false); },
      category: "city" as const,
    }));

  const filteredStatic = query
    ? staticCommands.filter(c => c.label.toLowerCase().includes(query.toLowerCase()) || c.description?.toLowerCase().includes(query.toLowerCase()))
    : staticCommands;

  const allCommands = query ? [...cityCommands, ...filteredStatic] : [...filteredStatic, ...cityCommands.slice(0, 3)];

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setSelectedIndex(i => Math.min(i + 1, allCommands.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setSelectedIndex(i => Math.max(i - 1, 0)); }
      if (e.key === "Enter" && allCommands[selectedIndex]) { allCommands[selectedIndex].action(); setQuery(""); }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, allCommands, selectedIndex]);

  return { open, setOpen, query, setQuery, allCommands, selectedIndex, setSelectedIndex };
}