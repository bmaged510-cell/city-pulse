import { supabase } from "@/lib/supabase";
import type { City } from "@/types";

export async function getAllCities(): Promise<City[]> {
  const { data, error } = await supabase
    .from("cities")
    .select("*")
    .order("population", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function getCityById(id: string): Promise<City | null> {
  const { data, error } = await supabase
    .from("cities")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;
  return data;
}

export async function searchCities(query: string): Promise<City[]> {
  const { data, error } = await supabase
    .from("cities")
    .select("*")
    .or(`name.ilike.%${query}%,country.ilike.%${query}%`)
    .order("population", { ascending: false })
    .limit(10);
  if (error) throw error;
  return data || [];
}

export async function getTopCities(limit: number = 6): Promise<City[]> {
  const { data, error } = await supabase
    .from("cities")
    .select("*")
    .order("population", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data || [];
}