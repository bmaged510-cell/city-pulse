"use client";

import { useHomePage } from "@/hooks/useHomePage";
import { getFlagUrl } from "@/lib/countryUtils";
import { SkeletonCard } from "@/components/ui/Skeleton";
import Link from "next/link";
import Image from "next/image";
import CityOfTheDay from "@/components/city/CityOfTheDay";
import RadarAnimation from "@/components/ui/RadarAnimation";

export default function HomePage() {
  const {
    cities, citiesLoading, search, setSearch,
    filtered, displayText, recentCities, featuredCities,
  } = useHomePage();

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>

      <section style={{
        minHeight: "90vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "80px 24px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(79,124,255,0.08) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", top: "20%", left: "10%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "5%", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(79,124,255,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>

          <div style={{ marginBottom: 16, animation: "fadeInUp 0.6s ease 0s both", display: "flex", justifyContent: "center" }}>
            <RadarAnimation />
          </div>

          <div style={{ marginBottom: 24, animation: "fadeInUp 0.6s ease 0.1s both" }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 100,
              border: "1px solid var(--border-accent)", background: "var(--accent-glow)",
              fontSize: 12, fontFamily: "var(--font-display)", fontWeight: 600,
              color: "var(--accent-primary)", letterSpacing: "0.08em", textTransform: "uppercase",
            }}>
              <span className="dot-live" style={{ width: 6, height: 6 }} />
              Real-time Urban Intelligence
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(48px, 8vw, 96px)", fontFamily: "var(--font-display)", fontWeight: 800,
            lineHeight: 1.05, letterSpacing: "-0.04em", marginBottom: 8, color: "var(--text-primary)",
            animation: "fadeInUp 0.6s ease 0.2s both",
          }}>Feel the pulse of</h1>

          <h1 style={{
            fontSize: "clamp(48px, 8vw, 96px)", fontFamily: "var(--font-display)", fontWeight: 800,
            lineHeight: 1.05, letterSpacing: "-0.04em", marginBottom: 32, minHeight: "1.2em",
            animation: "fadeInUp 0.6s ease 0.3s both",
          }}>
            <span style={{
              background: "linear-gradient(135deg, #fff 0%, var(--accent-primary) 50%, var(--accent-secondary) 100%)",
              WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
              display: "inline-block", minWidth: "4px",
            }}>{displayText}</span>
            <span style={{
              display: "inline-block", width: 4, height: "0.8em", background: "var(--accent-primary)",
              marginLeft: 4, verticalAlign: "middle", borderRadius: 2,
              animation: "pulse-glow 1s ease-in-out infinite",
            }} />
          </h1>

          <p style={{
            fontSize: "clamp(16px, 2vw, 20px)", color: "var(--text-secondary)",
            maxWidth: 560, lineHeight: 1.7, marginBottom: 48,
            fontFamily: "var(--font-body)", fontWeight: 300,
            animation: "fadeInUp 0.6s ease 0.4s both",
          }}>
            Discover what's happening in any city right now — live crowds, weather, events, and moments shared by people on the ground.
          </p>

          <div style={{ width: "100%", maxWidth: 560, position: "relative", marginBottom: 48, animation: "fadeInUp 0.6s ease 0.5s both" }}>
            <div style={{
              position: "absolute", inset: -1, borderRadius: "calc(var(--radius-lg) + 1px)",
              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              opacity: search ? 0.6 : 0.2, transition: "opacity 0.3s", zIndex: 0,
            }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search any city in the world..."
                style={{
                  width: "100%", padding: "18px 56px 18px 24px",
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)", fontSize: 16,
                  fontFamily: "var(--font-body)", color: "var(--text-primary)",
                  outline: "none", transition: "all 0.3s",
                }}
              />
              <div style={{ position: "absolute", right: 18, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", fontSize: 20 }}>⌕</div>
            </div>

            {search && filtered.length > 0 && (
              <div style={{
                position: "absolute", top: "calc(100% + 8px)", left: 0, right: 0,
                background: "var(--bg-card)", border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)", overflow: "hidden", zIndex: 100,
                boxShadow: "0 24px 48px rgba(0,0,0,0.4)",
              }}>
                {filtered.slice(0, 6).map((city, i) => (
                  <Link key={city.id} href={`/city/${city.id}`} style={{ textDecoration: "none" }}>
                    <div style={{
                      padding: "14px 20px", display: "flex", alignItems: "center",
                      justifyContent: "space-between", cursor: "pointer",
                      borderBottom: i < Math.min(filtered.length, 6) - 1 ? "1px solid var(--border)" : "none",
                      transition: "background 0.2s",
                    }}
                      onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-card-hover)")}
                      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <Image src={getFlagUrl(city.country)} alt={city.country} width={24} height={16} style={{ objectFit: "cover", borderRadius: 2 }} />
                        <div>
                          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, color: "var(--text-primary)" }}>{city.name}</div>
                          <div style={{ fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>{city.country}</div>
                        </div>
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{city.population.toLocaleString()} pop.</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", animation: "fadeInUp 0.6s ease 0.6s both" }}>
            {["Cairo", "Dubai", "London", "Tokyo", "New York"].map(name => (
              <button key={name} onClick={() => setSearch(name)} style={{
                padding: "8px 16px", borderRadius: 100, background: "var(--bg-card)",
                border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: 13,
                fontFamily: "var(--font-body)", cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-accent)"; e.currentTarget.style.color = "var(--accent-primary)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
              >{name}</button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "40px 32px 0", maxWidth: 1200, margin: "0 auto" }}>
        <CityOfTheDay />
      </section>

      {recentCities.length > 0 && (
        <section style={{ padding: "40px 32px 0", maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 12, color: "var(--accent-primary)", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Continue Exploring</p>
            <h2 style={{ fontSize: 24, fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em" }}>Recently Viewed</h2>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {recentCities.map((city, i) => (
              <Link key={city.id} href={`/city/${city.id}`} style={{ textDecoration: "none" }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "10px 16px",
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)", transition: "all 0.2s", cursor: "pointer",
                  animation: `fadeInUp 0.4s ease ${i * 0.06}s both`,
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-accent)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; }}
                >
                  <Image src={getFlagUrl(city.country)} alt={city.country} width={24} height={16} style={{ objectFit: "cover", borderRadius: 2 }} />
                  <span style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-primary)" }}>{city.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section style={{ padding: "80px 32px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 48, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div>
            <p style={{ fontSize: 12, color: "var(--accent-primary)", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Explore</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em" }}>Trending Cities</h2>
          </div>
          <span style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{cities.length} cities worldwide</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {citiesLoading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : featuredCities.map((city, i) => (
              <Link key={city.id} href={`/city/${city.id}`} style={{ textDecoration: "none" }}>
                <div className="card" style={{ padding: 24, cursor: "pointer", animation: `fadeInUp 0.6s ease ${i * 0.08}s both`, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, right: 0, width: 120, height: 120, background: `radial-gradient(circle at 100% 0%, ${i % 2 === 0 ? "rgba(79,124,255,0.06)" : "rgba(124,58,237,0.06)"} 0%, transparent 70%)`, pointerEvents: "none" }} />
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12, overflow: "hidden",
                      border: `1px solid ${i % 3 === 0 ? "rgba(79,124,255,0.2)" : i % 3 === 1 ? "rgba(124,58,237,0.2)" : "rgba(245,197,24,0.2)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: `linear-gradient(135deg, ${i % 3 === 0 ? "#4f7cff22" : i % 3 === 1 ? "#7c3aed22" : "#f5c51822"}, transparent)`,
                    }}>
                      <Image src={getFlagUrl(city.country, "w40")} alt={city.country} width={32} height={22} style={{ objectFit: "cover" }} />
                    </div>
                    <span style={{ fontSize: 11, padding: "4px 10px", borderRadius: 100, background: "rgba(34,197,94,0.1)", color: "#22c55e", fontFamily: "var(--font-display)", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                      <span className="dot-live" style={{ width: 5, height: 5, background: "#22c55e" }} />Live
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, marginBottom: 4, letterSpacing: "-0.02em" }}>{city.name}</h3>
                  <p style={{ fontSize: 13, color: "var(--text-secondary)", fontFamily: "var(--font-body)", marginBottom: 16 }}>{city.country}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 16, borderTop: "1px solid var(--border)" }}>
                    <div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 2 }}>Population</div>
                      <div style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600 }}>{(city.population / 1000000).toFixed(1)}M</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 2 }}>Timezone</div>
                      <div style={{ fontSize: 13, fontFamily: "var(--font-body)", color: "var(--text-secondary)" }}>{city.timezone?.split("/")[1]?.replace("_", " ") || "—"}</div>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          }
        </div>
      </section>

      <section style={{ padding: "80px 32px", borderTop: "1px solid var(--border)", background: "var(--bg-secondary)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32, textAlign: "center" }}>
          {[
            { number: `${cities.length}+`, label: "Cities Tracked" },
            { number: "24/7", label: "Live Monitoring" },
            { number: "∞", label: "Real-time Moments" },
            { number: "1ms", label: "Update Latency" },
          ].map((stat, i) => (
            <div key={i} style={{ animation: `fadeInUp 0.6s ease ${i * 0.1}s both` }}>
              <div style={{ fontSize: "clamp(36px, 5vw, 56px)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.04em", marginBottom: 8, background: "linear-gradient(135deg, #fff 0%, var(--accent-primary) 50%, var(--accent-secondary) 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{stat.number}</div>
              <div style={{ fontSize: 14, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ padding: "32px", borderTop: "1px solid var(--border)", textAlign: "center" }}>
        <p style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
          CityPulse — Built with Next.js, Supabase & ♥
        </p>
      </footer>
    </main>
  );
}