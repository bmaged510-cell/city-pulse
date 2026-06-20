"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [username, setUsername] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
      else setUsername("");
    });
    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase.from("profiles").select("username").eq("id", userId).single();
    if (data) setUsername(data.username);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setMenuOpen(false);
    setMobileMenuOpen(false);
    router.push("/");
  };

  const navLinks = [
    { label: "Explore", href: "/explore" },
    { label: "Map", href: "/map" },
    { label: "Compare", href: "/compare" },
    { label: "AI Assistant", href: "/assistant" },
  ];

  return (
    <>
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        padding: "16px 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(20px)",
        background: "rgba(5,5,8,0.8)",
      }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 800, fontFamily: "var(--font-display)", color: "white",
          }}>C</div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, color: "var(--text-primary)", letterSpacing: "-0.03em" }}>
            City<span style={{ color: "var(--accent-primary)" }}>Pulse</span>
          </span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: 24 }} className="mobile-hide">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} style={{
              textDecoration: "none", fontSize: 13, fontFamily: "var(--font-display)",
              fontWeight: 600, color: "var(--text-secondary)", transition: "color 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--text-primary)"}
              onMouseLeave={e => e.currentTarget.style.color = "var(--text-secondary)"}
            >{link.label}</Link>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>



<button
  onClick={() => {
    const event = new KeyboardEvent("keydown", { key: "k", metaKey: true, bubbles: true });
    window.dispatchEvent(event);
  }}
  style={{
    display: "flex", alignItems: "center", gap: 6,
    padding: "6px 12px", background: "var(--bg-card)",
    border: "1px solid var(--border)", borderRadius: 8,
    color: "var(--text-muted)", fontSize: 12,
    fontFamily: "var(--font-body)", cursor: "pointer",
    transition: "all 0.2s",
  }}
  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-hover)"}
  onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
  className="mobile-hide"
>
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
  Search
  
</button>








          <ThemeToggle />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }} className="mobile-hide">
            <span className="dot-live" />
            <span style={{ fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>Live</span>
          </div>

          {user ? (
            <div style={{ position: "relative" }} className="mobile-hide">
              <button onClick={() => setMenuOpen(!menuOpen)} style={{
                display: "flex", alignItems: "center", gap: 10,
                background: "var(--bg-card)", border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)", padding: "8px 14px",
                cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-hover)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, fontFamily: "var(--font-display)", color: "white",
                }}>
                  {username?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || "U"}
                </div>
                <span style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-primary)" }}>
                  {username || "Profile"}
                </span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  style={{ color: "var(--text-muted)", transform: menuOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {menuOpen && (
                <div style={{
                  position: "absolute", top: "calc(100% + 8px)", right: 0,
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)", overflow: "hidden",
                  boxShadow: "0 16px 40px rgba(0,0,0,0.4)", minWidth: 180,
                  animation: "fadeInUp 0.2s ease both",
                }}>
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-primary)" }}>{username}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)", marginTop: 2 }}>{user.email}</div>
                  </div>
                  {[
                    { label: "Dashboard", href: "/dashboard", icon: "📊" },
                    { label: "My Profile", href: "/profile", icon: "👤" },
                    { label: "World Map", href: "/map", icon: "🗺️" },
                    { label: "AI Assistant", href: "/assistant", icon: "🤖" },
                    { label: "Compare Cities", href: "/compare", icon: "⚖️" },
                  ].map((item, i) => (
                    <Link key={i} href={item.href} style={{ textDecoration: "none" }}>
                      <div onClick={() => setMenuOpen(false)} style={{
                        padding: "10px 16px", display: "flex", alignItems: "center", gap: 10,
                        cursor: "pointer", transition: "background 0.2s",
                        fontSize: 13, fontFamily: "var(--font-body)", color: "var(--text-secondary)",
                      }}
                        onMouseEnter={e => e.currentTarget.style.background = "var(--bg-card-hover)"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                      >
                        <span>{item.icon}</span>{item.label}
                      </div>
                    </Link>
                  ))}
                  <div style={{ borderTop: "1px solid var(--border)" }}>
                    <button onClick={handleLogout} style={{
                      width: "100%", padding: "10px 16px",
                      display: "flex", alignItems: "center", gap: 10,
                      background: "transparent", border: "none",
                      cursor: "pointer", transition: "background 0.2s",
                      fontSize: 13, fontFamily: "var(--font-body)", color: "#e24b4a", textAlign: "left",
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(226,75,74,0.08)"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
                      </svg>
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }} className="mobile-hide">
              <Link href="/auth/login" style={{ textDecoration: "none" }}>
                <button className="btn-ghost" style={{ padding: "8px 16px", fontSize: 13 }}>Sign In</button>
              </Link>
              <Link href="/auth/signup" style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ padding: "8px 16px", fontSize: 13 }}><span>Get Started</span></button>
              </Link>
            </div>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: "none", background: "transparent", border: "1px solid var(--border)",
              borderRadius: 8, padding: "6px 10px", cursor: "pointer", color: "var(--text-primary)",
            }}
            className="mobile-menu-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileMenuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div style={{
          position: "fixed", top: 65, left: 0, right: 0, bottom: 0,
          background: "var(--bg-primary)", zIndex: 49, padding: 24,
          borderTop: "1px solid var(--border)", overflowY: "auto",
          animation: "fadeIn 0.2s ease both",
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 24 }}>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} style={{ textDecoration: "none" }}
                onClick={() => setMobileMenuOpen(false)}>
                <div style={{
                  padding: "14px 16px", borderRadius: "var(--radius-md)",
                  fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16,
                  color: "var(--text-primary)", transition: "background 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--bg-card)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >{link.label}</div>
              </Link>
            ))}
          </div>

          {user ? (
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, fontWeight: 700, color: "white",
                }}>
                  {username?.[0]?.toUpperCase() || "U"}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>{username}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{user.email}</div>
                </div>
              </div>
              {[
                { label: "Dashboard", href: "/dashboard" },
                { label: "My Profile", href: "/profile" },
              ].map(item => (
                <Link key={item.href} href={item.href} style={{ textDecoration: "none" }}
                  onClick={() => setMobileMenuOpen(false)}>
                  <div style={{
                    padding: "12px 16px", borderRadius: "var(--radius-md)",
                    fontFamily: "var(--font-body)", fontSize: 15, color: "var(--text-secondary)",
                  }}>{item.label}</div>
                </Link>
              ))}
              <button onClick={handleLogout} style={{
                width: "100%", marginTop: 8, padding: "12px 16px",
                background: "rgba(226,75,74,0.1)", border: "1px solid rgba(226,75,74,0.2)",
                borderRadius: "var(--radius-md)", color: "#e24b4a",
                fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14,
                cursor: "pointer", textAlign: "left",
              }}>Sign Out</button>
            </div>
          ) : (
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
              <Link href="/auth/login" style={{ textDecoration: "none" }} onClick={() => setMobileMenuOpen(false)}>
                <button className="btn-ghost" style={{ width: "100%", padding: "14px" }}>Sign In</button>
              </Link>
              <Link href="/auth/signup" style={{ textDecoration: "none" }} onClick={() => setMobileMenuOpen(false)}>
                <button className="btn-primary" style={{ width: "100%", padding: "14px" }}><span>Get Started</span></button>
              </Link>
            </div>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .mobile-hide { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}