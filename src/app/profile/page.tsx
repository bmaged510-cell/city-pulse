"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getTopCities } from "@/services/cityService";
import { getFlagUrl } from "@/lib/countryUtils";
import { useRouter } from "next/navigation";
import type { City } from "@/types";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [username, setUsername] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [recentCities, setRecentCities] = useState<City[]>([]);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) { router.push("/auth/login"); return; }
      setUser(session.user);
      fetchProfile(session.user.id);
    });
    getTopCities(4).then(data => {
      setRecentCities(data);
      setLoading(false);
    });
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase.from("profiles").select("*").eq("id", userId).single();
    if (data) { setUsername(data.username); setNewUsername(data.username); }
  };

  const handleSave = async () => {
    if (!newUsername.trim()) { setError("Username cannot be empty"); return; }
    setSaving(true); setError("");
    const { error } = await supabase.from("profiles").update({ username: newUsername }).eq("id", user.id);
    if (error) { setError(error.message); setSaving(false); return; }
    setUsername(newUsername);
    setSuccess(true);
    setSaving(false);
    setEditMode(false);
    setTimeout(() => setSuccess(false), 3000);
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 48, height: 48, borderRadius: "50%", border: "2px solid var(--border)", borderTop: "2px solid var(--accent-primary)", animation: "spin-slow 0.8s linear infinite" }} />
    </div>
  );

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 32px" }}>

        <div style={{ marginBottom: 40, animation: "fadeInUp 0.6s ease both" }}>
          <p style={{ fontSize: 12, color: "var(--accent-primary)", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Account</p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em" }}>My Profile</h1>
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", padding: 32, marginBottom: 24, animation: "fadeInUp 0.6s ease 0.1s both" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 32 }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 28, fontWeight: 800, fontFamily: "var(--font-display)", color: "white",
              border: "3px solid var(--border)",
            }}>
              {username?.[0]?.toUpperCase() || "?"}
            </div>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, letterSpacing: "-0.02em", marginBottom: 4 }}>{username}</h2>
              <p style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{user?.email}</p>
            </div>
            <button onClick={() => setEditMode(!editMode)} style={{
              marginLeft: "auto", padding: "8px 16px",
              background: editMode ? "var(--accent-glow)" : "transparent",
              border: `1px solid ${editMode ? "var(--border-accent)" : "var(--border)"}`,
              borderRadius: "var(--radius-md)", color: editMode ? "var(--accent-primary)" : "var(--text-secondary)",
              fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600,
              cursor: "pointer", transition: "all 0.2s",
            }}>
              {editMode ? "Cancel" : "Edit Profile"}
            </button>
          </div>

          {success && (
            <div style={{
              padding: "12px 16px", borderRadius: "var(--radius-md)", marginBottom: 20,
              background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)",
              color: "#22c55e", fontSize: 13, fontFamily: "var(--font-body)",
            }}>✓ Profile updated successfully!</div>
          )}

          {error && (
            <div style={{
              padding: "12px 16px", borderRadius: "var(--radius-md)", marginBottom: 20,
              background: "rgba(226,75,74,0.1)", border: "1px solid rgba(226,75,74,0.2)",
              color: "#e24b4a", fontSize: 13, fontFamily: "var(--font-body)",
            }}>{error}</div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, letterSpacing: "0.02em" }}>USERNAME</label>
              <input
                value={editMode ? newUsername : username}
                onChange={e => setNewUsername(e.target.value)}
                disabled={!editMode}
                style={{
                  width: "100%", padding: "14px 16px",
                  background: editMode ? "var(--bg-secondary)" : "var(--bg-primary)",
                  border: `1px solid ${editMode ? "var(--border-accent)" : "var(--border)"}`,
                  borderRadius: "var(--radius-md)", fontSize: 15,
                  fontFamily: "var(--font-body)", color: editMode ? "var(--text-primary)" : "var(--text-secondary)",
                  outline: "none", transition: "all 0.2s",
                }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, letterSpacing: "0.02em" }}>EMAIL</label>
              <input
                value={user?.email || ""}
                disabled
                style={{
                  width: "100%", padding: "14px 16px",
                  background: "var(--bg-primary)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)", fontSize: 15,
                  fontFamily: "var(--font-body)", color: "var(--text-secondary)",
                  outline: "none",
                }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, letterSpacing: "0.02em" }}>MEMBER SINCE</label>
              <input
                value={user?.created_at ? new Date(user.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : ""}
                disabled
                style={{
                  width: "100%", padding: "14px 16px",
                  background: "var(--bg-primary)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)", fontSize: 15,
                  fontFamily: "var(--font-body)", color: "var(--text-secondary)",
                  outline: "none",
                }}
              />
            </div>
          </div>

          {editMode && (
            <button onClick={handleSave} disabled={saving} style={{
              marginTop: 20, padding: "14px 28px",
              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              border: "none", borderRadius: "var(--radius-md)",
              color: "white", fontSize: 15,
              fontFamily: "var(--font-display)", fontWeight: 700,
              cursor: saving ? "not-allowed" : "pointer", transition: "all 0.3s",
            }}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          )}
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", padding: 32, animation: "fadeInUp 0.6s ease 0.2s both" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em", marginBottom: 4 }}>Explore Cities</h3>
          <p style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginBottom: 24 }}>Top cities you might want to visit</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {recentCities.map((city, i) => (
              <a key={city.id} href={`/city/${city.id}`} style={{ textDecoration: "none" }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
                  background: "var(--bg-secondary)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)", transition: "all 0.2s", cursor: "pointer",
                  animation: `fadeInUp 0.4s ease ${i * 0.08}s both`,
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-accent)"; e.currentTarget.style.background = "var(--bg-card-hover)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "var(--bg-secondary)"; }}
                >
                  <img src={getFlagUrl(city.country)} alt={city.country} style={{ width: 28, height: 20, objectFit: "cover", borderRadius: 3 }} />
                  <div>
                    <div style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600 }}>{city.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{city.country}</div>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: "auto", color: "var(--text-muted)" }}>
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}