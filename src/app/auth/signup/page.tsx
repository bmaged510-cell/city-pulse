"use client";

import { useSignupPage } from "@/hooks/useAuthPage";
import Link from "next/link";

export default function SignupPage() {
  const { email, setEmail, password, setPassword, username, setUsername, loading, error, success, handleSignup } = useSignupPage();

  if (success) return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ textAlign: "center", animation: "fadeInUp 0.6s ease both" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 28 }}>✓</div>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, marginBottom: 8 }}>Account created!</h2>
        <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>Check your email to confirm your account. Redirecting to login...</p>
      </div>
    </main>
  );

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(124,58,237,0.08) 0%, transparent 70%)" }} />

      <div style={{ width: "100%", maxWidth: 420, animation: "fadeInUp 0.6s ease both" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, fontFamily: "var(--font-display)", color: "white" }}>C</div>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, color: "var(--text-primary)", letterSpacing: "-0.03em" }}>City<span style={{ color: "var(--accent-primary)" }}>Pulse</span></span>
            </div>
          </Link>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 32, letterSpacing: "-0.03em", marginBottom: 8 }}>Join CityPulse</h1>
          <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)", fontSize: 15 }}>Create your account and explore the world</p>
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", padding: 32 }}>
          {error && (
            <div style={{ padding: "12px 16px", borderRadius: "var(--radius-md)", background: "rgba(226,75,74,0.1)", border: "1px solid rgba(226,75,74,0.2)", color: "#e24b4a", fontSize: 13, fontFamily: "var(--font-body)", marginBottom: 20 }}>{error}</div>
          )}

          {[
            { label: "USERNAME", value: username, setter: setUsername, type: "text", placeholder: "cityexplorer" },
            { label: "EMAIL", value: email, setter: setEmail, type: "email", placeholder: "you@example.com" },
            { label: "PASSWORD", value: password, setter: setPassword, type: "password", placeholder: "••••••••" },
          ].map((field, i) => (
            <div key={i} style={{ marginBottom: i < 2 ? 16 : 24 }}>
              <label style={{ display: "block", fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, letterSpacing: "0.02em" }}>{field.label}</label>
              <input
                type={field.type} value={field.value}
                onChange={e => field.setter(e.target.value)}
                placeholder={field.placeholder}
                onKeyDown={e => e.key === "Enter" && handleSignup()}
                style={{ width: "100%", padding: "14px 16px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", fontSize: 15, fontFamily: "var(--font-body)", color: "var(--text-primary)", outline: "none", transition: "all 0.2s" }}
                onFocus={e => e.target.style.borderColor = "var(--border-accent)"}
                onBlur={e => e.target.style.borderColor = "var(--border)"}
              />
            </div>
          ))}

          <button onClick={handleSignup} disabled={loading} style={{
            width: "100%", padding: "14px",
            background: loading ? "var(--bg-secondary)" : "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
            border: "none", borderRadius: "var(--radius-md)", color: "white", fontSize: 15,
            fontFamily: "var(--font-display)", fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer", transition: "all 0.3s",
          }}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </div>

        <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>
          Already have an account?{" "}
          <Link href="/auth/login" style={{ color: "var(--accent-primary)", textDecoration: "none", fontWeight: 500 }}>Sign in</Link>
        </p>
      </div>
    </main>
  );
}