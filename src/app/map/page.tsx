"use client";

import { useEffect, useState } from "react";
import { getAllCities } from "@/services/cityService";
import type { City } from "@/types";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { getFlagUrl } from "@/lib/countryUtils";

const WorldMap = dynamic(() => import("@/components/map/WorldMap"), { ssr: false });

export default function MapPage() {
  const router = useRouter();
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState<City[]>([]);

  useEffect(() => {
    getAllCities().then(data => {
      setCities(data);
      setFiltered(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!search.trim()) { setFiltered(cities); return; }
    const q = search.toLowerCase();
    setFiltered(cities.filter(c => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)));
  }, [search, cities]);

  const handleCityClick = (city: City) => {
    setSelectedCity(city);
  };

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "24px 32px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <p style={{ fontSize: 12, color: "var(--accent-primary)", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Live</p>
          <h1 style={{ fontSize: 28, fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em" }}>
            World Map
          </h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ position: "relative" }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search cities..."
              style={{
                padding: "10px 40px 10px 16px",
                background: "var(--bg-card)", border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)", fontSize: 14,
                fontFamily: "var(--font-body)", color: "var(--text-primary)",
                outline: "none", width: 220,
              }}
              onFocus={e => e.target.style.borderColor = "var(--border-accent)"}
              onBlur={e => e.target.style.borderColor = "var(--border)"}
            />
            <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>⌕</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 16px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)" }}>
            <span className="dot-live" />
            <span style={{ fontSize: 13, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>{cities.length} cities live</span>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", position: "relative" }}>
        <div style={{ flex: 1, minHeight: "calc(100vh - 140px)" }}>
          {!loading && <WorldMap cities={cities} onCityClick={handleCityClick} />}
        </div>

        <div style={{
          width: 320, borderLeft: "1px solid var(--border)",
          background: "var(--bg-secondary)", overflowY: "auto",
          maxHeight: "calc(100vh - 140px)",
        }}>
          {selectedCity ? (
            <div style={{ padding: 24, animation: "fadeInUp 0.3s ease both" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>Selected City</h3>
                <button onClick={() => setSelectedCity(null)} style={{
                  background: "transparent", border: "none", color: "var(--text-muted)",
                  cursor: "pointer", fontSize: 18, lineHeight: 1,
                }}>×</button>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <img src={getFlagUrl(selectedCity.country, "w80")} alt={selectedCity.country} style={{ width: 48, height: 32, objectFit: "cover", borderRadius: 6, border: "1px solid var(--border)" }} />
                <div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, letterSpacing: "-0.02em" }}>{selectedCity.name}</h2>
                  <p style={{ fontSize: 13, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>{selectedCity.country}</p>
                </div>
              </div>
              {[
                { label: "Population", value: selectedCity.population.toLocaleString() },
                { label: "Coordinates", value: `${selectedCity.lat.toFixed(2)}°, ${selectedCity.lng.toFixed(2)}°` },
                { label: "Timezone", value: selectedCity.timezone },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{item.label}</span>
                  <span style={{ fontSize: 12, fontFamily: "var(--font-display)", fontWeight: 600 }}>{item.value}</span>
                </div>
              ))}
              <button
                onClick={() => router.push(`/city/${selectedCity.id}`)}
                className="btn-primary"
                style={{ width: "100%", marginTop: 20 }}
              >
                <span>Explore {selectedCity.name} →</span>
              </button>
            </div>
          ) : (
            <div>
              <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)" }}>
                <p style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
                  {search ? `${filtered.length} results` : "All Cities"}
                </p>
              </div>
              {filtered.map((city, i) => (
                <div key={city.id}
                  onClick={() => setSelectedCity(city)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "12px 24px", cursor: "pointer",
                    borderBottom: "1px solid var(--border)",
                    transition: "background 0.2s",
                    animation: `fadeInUp 0.3s ease ${Math.min(i * 0.02, 0.4)}s both`,
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--bg-card)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <img src={getFlagUrl(city.country)} alt={city.country} style={{ width: 24, height: 16, objectFit: "cover", borderRadius: 2 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600 }}>{city.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{city.country}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
                    {(city.population / 1000000).toFixed(1)}M
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}