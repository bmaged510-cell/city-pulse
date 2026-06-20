import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getTopCities } from "@/services/cityService";
import { useRouter } from "next/navigation";
import type { City } from "@/types";

export const ACTIVITY_DATA = [
  { time: "00:00", users: 120 }, { time: "04:00", users: 80 },
  { time: "08:00", users: 340 }, { time: "12:00", users: 580 },
  { time: "16:00", users: 490 }, { time: "20:00", users: 620 },
  { time: "23:00", users: 280 },
];

export const REGION_DATA = [
  { name: "Asia", value: 35, color: "#4f7cff" },
  { name: "Europe", value: 28, color: "#7c3aed" },
  { name: "Americas", value: 22, color: "#f5c518" },
  { name: "Africa", value: 10, color: "#22c55e" },
  { name: "Others", value: 5, color: "#888" },
];

export function useDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [username, setUsername] = useState("");
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalUsers] = useState(Math.floor(Math.random() * 5000) + 2000);
  const [activeNow] = useState(Math.floor(Math.random() * 800) + 200);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) { router.push("/auth/login"); return; }
      setUser(session.user);
      fetchProfile(session.user.id);
    });
    getTopCities(10).then(data => {
      setCities(data);
      setLoading(false);
    });
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase.from("profiles").select("username").eq("id", userId).single();
    if (data) setUsername(data.username);
  };

  return { user, username, cities, loading, totalUsers, activeNow };
}