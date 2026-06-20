"use client";

import { useDashboardPage, ACTIVITY_DATA, REGION_DATA } from "@/hooks/useDashboardPage";
import { getFlagUrl } from "@/lib/countryUtils";
import Link from "next/link";
import Image from "next/image";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function DashboardPage() {
  const { username, cities, loading, totalUsers, activeNow } = useDashboardPage();

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 48, height: 48, borderRadius: "50%", border: "2px solid var(--border)", borderTop: "2px solid var(--accent-primary)", animation: "spin-slow 0.8s linear infinite" }} />
    </div>
  );

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>

        <div style={{ marginBottom: 40, animation: "fadeInUp 0.6s ease both" }}>
          <p style={{ fontSize: 12, color: "var(--accent-primary)", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Dashboard</p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 4 }}>
            Welcome back, <span style={{ background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{username || "Explorer"}</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)", fontSize: 15 }}>Here's what's happening across the globe right now.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
          {[
            { label: "Total Cities", value: cities.length, sub: "worldwide", color: "var(--accent-primary)" },
            { label: "Total Users", value: totalUsers.toLocaleString(), sub: "registered", color: "var(--accent-secondary)" },
            { label: "Active Now", value: activeNow.toLocaleString(), sub: "online", color: "#22c55e", live: true },
            { label: "AI Itineraries", value: "∞", sub: "generated", color: "var(--gold)" },
          ].map((stat, i) => (
            <div key={i} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24, animation: `fadeInUp 0.5s ease ${i * 0.08}s both`, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: `radial-gradient(circle at 100% 0%, ${stat.color}22 0%, transparent 70%)` }} />
              <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 6 }}>
                {stat.live && <span className="dot-live" style={{ width: 5, height: 5 }} />}
                {stat.label}
              </div>
              <div style={{ fontSize: 32, fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em", color: stat.color, marginBottom: 4 }}>{stat.value}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{stat.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 32 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24 }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Global Activity</h3>
            <p style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 24 }}>Active users throughout the day</p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={ACTIVITY_DATA}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f7cff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4f7cff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="time" tick={{ fill: "#44445a", fontSize: 11, fontFamily: "var(--font-body)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#44445a", fontSize: 11, fontFamily: "var(--font-body)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8, fontFamily: "var(--font-body)", fontSize: 12 }} labelStyle={{ color: "var(--text-secondary)" }} itemStyle={{ color: "var(--accent-primary)" }} />
                <Area type="monotone" dataKey="users" stroke="#4f7cff" strokeWidth={2} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24 }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>By Region</h3>
            <p style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 16 }}>User distribution</p>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={REGION_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {REGION_DATA.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8, fontFamily: "var(--font-body)", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
              {REGION_DATA.map((region, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: region.color }} />
                    <span style={{ fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>{region.name}</span>
                  </div>
                  <span style={{ fontSize: 12, fontFamily: "var(--font-display)", fontWeight: 600 }}>{region.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Top Cities by Population</h3>
              <p style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>Most populated cities on CityPulse</p>
            </div>
            <Link href="/" style={{ textDecoration: "none" }}>
              <button style={{ padding: "8px 16px", background: "transparent", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", color: "var(--text-secondary)", fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-accent)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
              >View All →</button>
            </Link>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {cities.map((city, i) => (
              <Link key={city.id} href={`/city/${city.id}`} style={{ textDecoration: "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 16px", borderRadius: "var(--radius-md)", transition: "background 0.2s", cursor: "pointer", animation: `fadeInUp 0.4s ease ${i * 0.04}s both` }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--bg-card-hover)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <span style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--font-display)", fontWeight: 600, width: 20 }}>#{i + 1}</span>
                  <Image src={getFlagUrl(city.country)} alt={city.country} width={28} height={20} style={{ objectFit: "cover", borderRadius: 3 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600 }}>{city.name}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{city.country}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 700 }}>{(city.population / 1000000).toFixed(1)}M</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>population</div>
                  </div>
                  <div style={{ width: 120, height: 4, background: "var(--bg-secondary)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: 2, width: `${(city.population / 35000000) * 100}%`, background: "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))" }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}