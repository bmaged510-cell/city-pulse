import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Moment } from "@/types";

export function useRealtimeMoments(cityId: string) {
  const [moments, setMoments] = useState<Moment[]>([]);

  useEffect(() => {
    supabase
      .from("moments")
      .select("*, profiles(username, avatar_url)")
      .eq("city_id", cityId)
      .order("created_at", { ascending: false })
      .limit(20)
      .then(({ data }) => { if (data) setMoments(data); });

    const channel = supabase
      .channel(`moments:${cityId}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "moments", filter: `city_id=eq.${cityId}` },
        async (payload) => {
          const { data } = await supabase
            .from("moments")
            .select("*, profiles(username, avatar_url)")
            .eq("id", payload.new.id)
            .single();
          if (data) setMoments(prev => [data, ...prev]);
        }
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "moments", filter: `city_id=eq.${cityId}` },
        (payload) => {
          setMoments(prev => prev.filter(m => m.id !== payload.old.id));
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [cityId]);

  return { moments, setMoments };
}

export function useRealtimeActiveUsers(cityId: string) {
  const [activeUsers, setActiveUsers] = useState(Math.floor(Math.random() * 800) + 100);

  useEffect(() => {
    const channel = supabase.channel(`presence:${cityId}`, {
      config: { presence: { key: cityId } },
    });

    channel
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState();
        setActiveUsers(Object.keys(state).length + Math.floor(Math.random() * 100) + 50);
      })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel.track({ city_id: cityId, online_at: new Date().toISOString() });
        }
      });

    return () => { supabase.removeChannel(channel); };
  }, [cityId]);

  return activeUsers;
}