"use client";

import { useComparePage } from "@/hooks/useComparePage";
import { getFlagUrl } from "@/lib/countryUtils";
import Image from "next/image";
import type { City, WeatherData } from "@/types";

interface CityCompareData {
  city: City;
  weather: WeatherData | null;
  time: string;
  busyness: number;
  activeUsers: number;
}

const CompareMetric = ({ label, valueA, valueB, unit = "" }: { label: string; valueA: number; valueB: number; unit?: string }) => {
  const total = valueA + valueB;
  const percentA = total > 0 ? (valueA / total) * 100 : 50;
  const percentB = total > 0 ? (valueB / total) * 100 : 50;
  const winnerA = valueA >= valueB;

  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 700, color: winnerA ? "var(--accent-primary)" : "var(--text-secondary)" }}>{valueA.toLocaleString()}{unit}</span>
        <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{label}</span>
        <span style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 700, color: !winnerA ? "var(--accent-primary)" : "var(--text-secondary)" }}>{valueB.toLocaleString()}{unit}</span>
      </div>
      <div style={{ display: "flex", height: 6, borderRadius: 3, overflow: "hidden", gap: 2 }}>
        <div style={{ width: `${percentA}%`, background: winnerA ? "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))" : "var(--bg-secondary)", borderRadius: "3px 0 0 3px", transition: "width 1s ease" }} />
        <div style={{ width: `${percentB}%`, background: !winnerA ? "linear-gradient(90deg, var(--accent-secondary), var(--accent-primary))" : "var(--bg-secondary)", borderRadius: "0 3px 3px 0", transition: "width 1s ease" }} />
      </div>
    </div>
  );
};

const CitySelector = ({ slot, selected, onSelect, cities, search, setSearch, showDropdown, setShowDropdown, filteredCities }: {
  slot: "a" | "b"; selected: City | null; onSelect: (c: City) => void;
  cities: City[]; search: string; setSearch: (s: string) => void;
  showDropdown: boolean; setShowDropdown: (v: boolean) => void;
  filteredCities: City[];
}) => (
  <div style={{ flex: 1, position: "relative" }}>
    <div onClick={() => setShowDropdown(!showDropdown)} style={{
      padding: 24, background: "var(--bg-card)", border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)", cursor: "pointer", transition: "all 0.2s",
      textAlign: "center", minHeight: 120, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 8,
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-accent)"}
      onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
    >
      {selected ? (
        <>
          <Image src={getFlagUrl(selected.country, "w80")} alt={selected.country} width={56} height={38} style={{ objectFit: "cover", borderRadius: 6, border: "1px solid var(--border)" }} />
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, letterSpacing: "-0.02em" }}>{selected.name}</div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>{selected.country}</div>
        </>
      ) : (
        <>
          <div style={{ fontSize: 32 }}>🌍</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, color: "var(--text-secondary)" }}>Select City {slot.toUpperCase()}</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>Click to choose</div>
        </>
      )}
    </div>

    {showDropdown && (
      <div style={{ position: "absolute", top: "calc(100% + 8px)", left: 0, right: 0, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", boxShadow: "0 16px 40px rgba(0,0,0,0.4)", zIndex: 100, overflow: "hidden", animation: "fadeInUp 0.2s ease both" }}>
        <div style={{ padding: 12, borderBottom: "1px solid var(--border)" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search cities..." autoFocus
            style={{ width: "100%", padding: "8px 12px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", fontSize: 13, fontFamily: "var(--font-body)", color: "var(--text-primary)", outline: "none" }}
          />
        </div>
        <div style={{ maxHeight: 240, overflowY: "auto" }}>
          {filteredCities.map(city => (
            <div key={city.id} onClick={() => { onSelect(city); setShowDropdown(false); setSearch(""); }}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", transition: "background 0.2s", borderBottom: "1px solid var(--border)" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--bg-card-hover)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <Image src={getFlagUrl(city.country)} alt={city.country} width={24} height={16} style={{ objectFit: "cover", borderRadius: 2 }} />
              <div>
                <div style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600 }}>{city.name}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{city.country}</div>
              </div>
              <div style={{ marginLeft: "auto", fontSize: 11, color: "var(--text-muted)" }}>{(city.population / 1000000).toFixed(1)}M</div>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

export default function ComparePage() {
  const { cities, cityA, setCityA, cityB, setCityB, dataA, dataB, search, setSearch, showDropdown, setShowDropdown, filteredCities } = useComparePage();

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 32px" }}>

        <div style={{ marginBottom: 40, animation: "fadeInUp 0.6s ease both" }}>
          <p style={{ fontSize: 12, color: "var(--accent-primary)", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Analysis</p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 8 }}>Compare Cities</h1>
          <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)", fontSize: 15 }}>Select two cities to compare them side by side</p>
        </div>

        <div style={{ display: "flex", gap: 16, alignItems: "stretch", marginBottom: 40 }}>
          <CitySelector
            slot="a" selected={cityA} onSelect={setCityA} cities={cities}
            search={search.a} setSearch={s => setSearch(prev => ({ ...prev, a: s }))}
            showDropdown={showDropdown.a} setShowDropdown={v => setShowDropdown(prev => ({ ...prev, a: v }))}
            filteredCities={filteredCities("a")}
          />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 8px" }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, color: "white", fontFamily: "var(--font-display)" }}>VS</div>
          </div>
          <CitySelector
            slot="b" selected={cityB} onSelect={setCityB} cities={cities}
            search={search.b} setSearch={s => setSearch(prev => ({ ...prev, b: s }))}
            showDropdown={showDropdown.b} setShowDropdown={v => setShowDropdown(prev => ({ ...prev, b: v }))}
            filteredCities={filteredCities("b")}
          />
        </div>

        {dataA && dataB && (
          <div style={{ animation: "fadeInUp 0.6s ease both" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Local Time", valueA: dataA.time, valueB: dataB.time },
                { label: "Timezone", valueA: dataA.city.timezone?.split("/")[1]?.replace("_", " ") || "—", valueB: dataB.city.timezone?.split("/")[1]?.replace("_", " ") || "—" },
                { label: "Temperature", valueA: dataA.weather ? `${dataA.weather.temp}°C` : "N/A", valueB: dataB.weather ? `${dataB.weather.temp}°C` : "N/A" },
                { label: "Weather", valueA: dataA.weather?.description || "N/A", valueB: dataB.weather?.description || "N/A" },
              ].map((item, i) => (
                <div key={i} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: 20 }}>
                  <p style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>{item.label}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 15, fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--accent-primary)" }}>{item.valueA}</span>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>vs</span>
                    <span style={{ fontSize: 15, fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--accent-secondary)" }}>{item.valueB}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Image src={getFlagUrl(dataA.city.country)} alt={dataA.city.country} width={28} height={19} style={{ objectFit: "cover", borderRadius: 3 }} />
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--accent-primary)" }}>{dataA.city.name}</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text-muted)" }}>HEAD TO HEAD</h3>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--accent-secondary)" }}>{dataB.city.name}</span>
                  <Image src={getFlagUrl(dataB.city.country)} alt={dataB.city.country} width={28} height={19} style={{ objectFit: "cover", borderRadius: 3 }} />
                </div>
              </div>

              <CompareMetric label="Population" valueA={dataA.city.population} valueB={dataB.city.population} />
              <CompareMetric label="Active Users" valueA={dataA.activeUsers} valueB={dataB.activeUsers} />
              <CompareMetric label="Busyness Score" valueA={dataA.busyness} valueB={dataB.busyness} unit="%" />
              {dataA.weather && dataB.weather && (
                <>
                  <CompareMetric label="Temperature" valueA={dataA.weather.temp} valueB={dataB.weather.temp} unit="°C" />
                  <CompareMetric label="Humidity" valueA={dataA.weather.humidity} valueB={dataB.weather.humidity} unit="%" />
                  <CompareMetric label="Wind Speed" valueA={dataA.weather.wind_speed} valueB={dataB.weather.wind_speed} unit=" m/s" />
                </>
              )}
            </div>
          </div>
        )}

        {(!cityA || !cityB) && (
          <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⚖️</div>
            <p style={{ fontSize: 15 }}>Select two cities above to start comparing</p>
          </div>
        )}
      </div>
    </main>
  );
}