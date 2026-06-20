import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { City } from "@/types";

export function useCity(id: string) {
  const [city, setCity] = useState<City | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    supabase
      .from("cities")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data }) => {
        if (data) setCity(data);
        setLoading(false);
      });
  }, [id]);

  return { city, loading };
}

export function useAllCities() {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("cities")
      .select("*")
      .order("population", { ascending: false })
      .then(({ data }) => {
        if (data) setCities(data);
        setLoading(false);
      });
  }, []);

  return { cities, loading };
}