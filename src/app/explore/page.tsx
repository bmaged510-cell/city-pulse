"use client";

import { useExplorePage, CONTINENTS } from "@/hooks/useExplorePage";
import { getFlagUrl } from "@/lib/countryUtils";
import Link from "next/link";
import Image from "next/image";
import { SkeletonCity } from "@/components/ui/Skeleton";

export default function ExplorePage() {
  const { cities, filtered, search, setSearch, activeContinent, setActiveContinent, sortBy, setSortBy, loading } = useExplorePage();

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>

        <div style={{ marginBottom: 40, animation: "fadeInUp 0.6s ease both" }}>
          <p style={{ fontSize: 12, color: "var(--accent-primary)", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Discover</p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 8 }}>Explore the World</h1>
          <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)", fontSize: 15 }}>{cities.length} cities tracked live across every continent</p>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24, animation: "fadeInUp 0.6s ease 0.1s both" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search cities or countries..."
              style={{ width: "100%", padding: "12px 44px 12px 16px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", fontSize: 14, fontFamily: "var(--font-body)", color: "var(--text-primary)", outline: "none", transition: "all 0.2s" }}
              onFocus={e => e.target.style.borderColor = "var(--border-accent)"}
              onBlur={e => e.target.style.borderColor = "var(--border)"}
            />
            <div style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", fontSize: 18 }}>⌕</div>
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value as "population" | "name")} style={{ padding: "12px 16px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", fontSize: 14, fontFamily: "var(--font-body)", color: "var(--text-primary)", outline: "none", cursor: "pointer" }}>
            <option value="population">Sort by Population</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32, animation: "fadeInUp 0.6s ease 0.2s both" }}>
          {Object.keys(CONTINENTS).map(continent => (
            <button key={continent} onClick={() => setActiveContinent(continent)} style={{
              padding: "8px 16px", borderRadius: 100,
              background: activeContinent === continent ? "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))" : "var(--bg-card)",
              border: `1px solid ${activeContinent === continent ? "transparent" : "var(--border)"}`,
              color: activeContinent === continent ? "white" : "var(--text-secondary)",
              fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600,
              cursor: "pointer", transition: "all 0.2s",
            }}>{continent}</button>
          ))}
        </div>

        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {Array.from({ length: 12 }).map((_, i) => <SkeletonCity key={i} />)}
          </div>
        ) : (
          <>
            <p style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 16 }}>Showing {filtered.length} cities</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
              {filtered.map((city, i) => (
                <Link key={city.id} href={`/city/${city.id}`} style={{ textDecoration: "none" }}>
                  <div className="card" style={{ padding: 20, cursor: "pointer", animation: `fadeInUp 0.4s ease ${Math.min(i * 0.03, 0.5)}s both`, position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: "radial-gradient(circle at 100% 0%, rgba(79,124,255,0.04) 0%, transparent 70%)" }} />
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <Image src={getFlagUrl(city.country, "w40")} alt={city.country} width={36} height={24} style={{ objectFit: "cover", borderRadius: 4, border: "1px solid var(--border)" }} />
                      <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 100, background: "rgba(34,197,94,0.1)", color: "#22c55e", fontFamily: "var(--font-display)", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                        <span className="dot-live" style={{ width: 4, height: 4, background: "#22c55e" }} />Live
                      </span>
                    </div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, marginBottom: 2, letterSpacing: "-0.02em" }}>{city.name}</h3>
                    <p style={{ fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-body)", marginBottom: 12 }}>{city.country}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid var(--border)" }}>
                      <div>
                        <div style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 2 }}>Population</div>
                        <div style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600 }}>{(city.population / 1000000).toFixed(1)}M</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 2 }}>Timezone</div>
                        <div style={{ fontSize: 12, fontFamily: "var(--font-body)", color: "var(--text-secondary)" }}>{city.timezone?.split("/")[1]?.replace("_", " ") || "—"}</div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}