"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useCityPage } from "@/hooks/useCityPage";
import { getFlagUrl } from "@/lib/countryUtils";
import AddMoment from "@/components/city/AddMoment";
import ShareCityCard from "@/components/city/ShareCityCard";
import Image from "next/image";
import CityNotes from "@/components/city/CityNotes";


const CityMap = dynamic(() => import("@/components/map/CityMap"), { ssr: false });

const TABS = ["overview", "map", "itinerary", "moments"] as const;


export default function CityPage() {
  const {
    city, loading, time, date, weather,
    itinerary, itineraryLoading,
    moments, realtimeUsers, busyness,
    activeTab, handleTabChange, handleRegenerateItinerary,
  } = useCityPage();

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 48, height: 48, borderRadius: "50%", border: "2px solid var(--border)", borderTop: "2px solid var(--accent-primary)", animation: "spin-slow 0.8s linear infinite", margin: "0 auto 16px" }} />
        <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>Loading city data...</p>
      </div>
    </div>
  );

  if (!city) return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-display)", marginBottom: 16 }}>City not found</h2>
        <Link href="/" style={{ color: "var(--accent-primary)" }}>Go back home</Link>
      </div>
    </div>
  );

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <div style={{ padding: "48px 32px 32px", maxWidth: 1200, margin: "0 auto", animation: "fadeInUp 0.6s ease both" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 24, marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <img src={getFlagUrl(city.country, "w80")} alt={city.country} style={{ width: 64, height: 44, objectFit: "cover", borderRadius: 8, border: "1px solid var(--border)" }} />
            <div>
              <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, background: "linear-gradient(135deg, #fff 0%, var(--accent-primary) 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{city.name}</h1>
              <p style={{ fontSize: 16, color: "var(--text-secondary)", fontFamily: "var(--font-body)", marginTop: 4 }}>{city.country}</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {weather && (
              <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
                <img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} alt={weather.description} style={{ width: 48, height: 48 }} />
                <div>
                  <div style={{ fontSize: 28, fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em" }}>{weather.temp}°C</div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-body)", textTransform: "capitalize" }}>{weather.description}</div>
                </div>
                <div style={{ borderLeft: "1px solid var(--border)", paddingLeft: 12 }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 4 }}>Humidity</div>
                  <div style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600 }}>{weather.humidity}%</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginTop: 4 }}>Wind</div>
                  <div style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600 }}>{weather.wind_speed} m/s</div>
                </div>
              </div>
            )}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "16px 24px", textAlign: "right" }}>
              <div style={{ fontSize: "clamp(24px, 3vw, 36px)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{time}</div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-body)", marginTop: 4 }}>{date}</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 40 }}>
          {[
            { label: "Population", value: `${(city.population / 1000000).toFixed(1)}M` },
            { label: "Active Now", value: realtimeUsers.toLocaleString(), live: true },
            { label: "Busyness", value: `${busyness}%` },
            { label: "Timezone", value: city.timezone?.split("/")[1]?.replace("_", " ") || "—" },
          ].map((stat, i) => (
            <div key={i} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "20px", animation: `fadeInUp 0.5s ease ${i * 0.08}s both` }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 6 }}>
                {stat.live && <span className="dot-live" style={{ width: 5, height: 5 }} />}
                {stat.label}
              </div>
              <div style={{ fontSize: 24, fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: "-0.02em" }}>{stat.value}</div>
            </div>
          ))}
        </div>



        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
  <ShareCityCard city={city} weather={weather} time={time} busyness={busyness} />
</div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 32, borderBottom: "1px solid var(--border)" }}>
          {TABS.map(tab => (
            <button key={tab} onClick={() => handleTabChange(tab)} style={{
              padding: "10px 20px", background: "transparent", border: "none",
              borderBottom: activeTab === tab ? "2px solid var(--accent-primary)" : "2px solid transparent",
              color: activeTab === tab ? "var(--text-primary)" : "var(--text-secondary)",
              fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14,
              cursor: "pointer", transition: "all 0.2s", textTransform: "capitalize", marginBottom: -1,
            }}>{tab}</button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div style={{ animation: "fadeIn 0.3s ease both" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24 }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20, color: "var(--text-secondary)" }}>BUSYNESS LEVEL</h3>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 13, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>Current</span>
                    <span style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600 }}>{busyness}%</span>
                  </div>
                  <div style={{ height: 6, background: "var(--bg-secondary)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${busyness}%`, background: "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))", borderRadius: 3 }} />
                  </div>
                </div>
                {["Morning", "Afternoon", "Evening"].map((period, i) => {
                  const val = Math.floor(Math.random() * 70) + 20;
                  return (
                    <div key={period} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{period}</span>
                        <span style={{ fontSize: 12, fontFamily: "var(--font-display)", fontWeight: 600 }}>{val}%</span>
                      </div>
                      <div style={{ height: 4, background: "var(--bg-secondary)", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${val}%`, background: i === 0 ? "var(--accent-primary)" : i === 1 ? "var(--accent-secondary)" : "var(--gold)", borderRadius: 2 }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24 }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20, color: "var(--text-secondary)" }}>CITY INFO</h3>
                {[
                  { label: "Full Name", value: city.name },
                  { label: "Country", value: city.country },
                  { label: "Coordinates", value: `${city.lat.toFixed(2)}°, ${city.lng.toFixed(2)}°` },
                  { label: "Population", value: city.population.toLocaleString() },
                  { label: "Timezone", value: city.timezone },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 4 ? "1px solid var(--border)" : "none" }}>
                    <span style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{item.label}</span>
                    <span style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600 }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Map Tab */}
        {activeTab === "map" && (
          <div style={{ animation: "fadeIn 0.3s ease both", borderRadius: "var(--radius-lg)", overflow: "hidden", border: "1px solid var(--border)", height: 500 }}>
            <CityMap lat={city.lat} lng={city.lng} name={city.name} />
          </div>
        )}

        {/* Itinerary Tab */}
        {activeTab === "itinerary" && (
          <div style={{ animation: "fadeIn 0.3s ease both" }}>
            {itineraryLoading ? (
              <div style={{ textAlign: "center", padding: "80px 0" }}>
                <div style={{ width: 48, height: 48, borderRadius: "50%", border: "2px solid var(--border)", borderTop: "2px solid var(--accent-primary)", animation: "spin-slow 0.8s linear infinite", margin: "0 auto 16px" }} />
                <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>AI is crafting your perfect day in {city.name}...</p>
              </div>
            ) : itinerary.length > 0 ? (
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
                  <div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, letterSpacing: "-0.02em", marginBottom: 4 }}>Your Perfect Day in {city.name}</h3>
                    <p style={{ fontSize: 13, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>AI-generated itinerary based on local time and weather</p>
                  </div>
                  <button onClick={handleRegenerateItinerary} style={{ padding: "8px 16px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", color: "var(--text-secondary)", fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-accent)"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
                  >↺ Regenerate</button>
                </div>
                <div style={{ position: "relative" }}>
                  <div style={{ position: "absolute", left: 20, top: 0, bottom: 0, width: 1, background: "var(--border)" }} />
                  {itinerary.map((stop, i) => (
                    <div key={i} style={{ display: "flex", gap: 24, marginBottom: 24, animation: `fadeInUp 0.5s ease ${i * 0.1}s both` }}>
                      <div style={{ position: "relative", flexShrink: 0 }}>
                        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 700, color: "white", border: "3px solid var(--bg-primary)", zIndex: 1, position: "relative" }}>{i + 1}</div>
                      </div>
                      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 20, flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: "var(--accent-glow)", color: "var(--accent-primary)", fontFamily: "var(--font-display)", fontWeight: 600 }}>{stop.time}</span>
                          <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, letterSpacing: "-0.01em" }}>{stop.place}</h4>
                        </div>
                        <p style={{ fontSize: 14, color: "var(--text-secondary)", fontFamily: "var(--font-body)", lineHeight: 1.6, marginBottom: 12 }}>{stop.description}</p>
                        <div style={{ padding: "10px 14px", borderRadius: "var(--radius-sm)", background: "rgba(245,197,24,0.05)", border: "1px solid rgba(245,197,24,0.15)", display: "flex", gap: 8, alignItems: "flex-start" }}>
                          <span style={{ fontSize: 14 }}>💡</span>
                          <span style={{ fontSize: 13, color: "var(--gold)", fontFamily: "var(--font-body)", lineHeight: 1.5 }}>{stop.tip}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "80px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🗺️</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: 8 }}>Generate Your Itinerary</h3>
                <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)", marginBottom: 24 }}>Let AI plan your perfect day in {city.name}</p>
                <button onClick={handleRegenerateItinerary} className="btn-primary"><span>✨ Generate with AI</span></button>
              </div>
            )}
          </div>
        )}

        {/* Moments Tab */}
       {activeTab === "moments" && (
          <div style={{ animation: "fadeIn 0.3s ease both" }}>
            <AddMoment cityId={city.id} />
            {moments.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📍</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: 8 }}>No moments yet</h3>
                <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>Be the first to share a moment from {city.name}</p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 16 }}>
                {moments.map((moment, i) => (
                  <div key={moment.id} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: 20, animation: `fadeInUp 0.4s ease ${i * 0.05}s both` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                      <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, fontFamily: "var(--font-display)", color: "white" }}>
                        {(moment.profiles as any)?.username?.[0]?.toUpperCase() || "?"}
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600 }}>{(moment.profiles as any)?.username || "Anonymous"}</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{new Date(moment.created_at).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <p style={{ fontSize: 15, fontFamily: "var(--font-body)", lineHeight: 1.6 }}>{moment.content}</p>
                  </div>
                ))}
              </div>
            )}
            <CityNotes cityId={city.id} cityName={city.name} />
          </div>
        )}
      </div>
    </main>
  );
}