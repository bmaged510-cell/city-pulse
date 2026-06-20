"use client";

import { useOnboarding } from "@/hooks/useOnboarding";

export default function OnboardingTour() {
  const { show, step, steps, next, prev, finish, skip } = useOnboarding();

  if (!show) return null;

  const current = steps[step];
  const progress = ((step + 1) / steps.length) * 100;

  return (
    <>
      <div style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(4px)", zIndex: 300, animation: "fadeIn 0.3s ease both",
      }} />

      <div style={{
        position: "fixed", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "90%", maxWidth: 480, zIndex: 301,
        animation: "fadeInUp 0.4s ease both",
      }}>
        <div style={{
          background: "var(--bg-card)", border: "1px solid var(--border)",
          borderRadius: "var(--radius-xl)", overflow: "hidden",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
        }}>
          <div style={{ height: 3, background: "var(--bg-secondary)" }}>
            <div style={{
              height: "100%", width: `${progress}%`,
              background: "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
              transition: "width 0.4s ease", borderRadius: 2,
            }} />
          </div>

          <div style={{ padding: 32 }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{
                width: 72, height: 72, borderRadius: "50%",
                background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 32, margin: "0 auto 20px",
                animation: "float 3s ease-in-out infinite",
              }}>{current.emoji}</div>
              <h2 style={{
                fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24,
                letterSpacing: "-0.02em", marginBottom: 12, color: "var(--text-primary)",
              }}>{current.title}</h2>
              <p style={{
                fontSize: 15, color: "var(--text-secondary)", fontFamily: "var(--font-body)",
                lineHeight: 1.7, maxWidth: 360, margin: "0 auto",
              }}>{current.description}</p>
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 28 }}>
              {steps.map((_, i) => (
                <div key={i} style={{
                  width: i === step ? 24 : 8, height: 8, borderRadius: 4,
                  background: i === step ? "var(--accent-primary)" : i < step ? "var(--accent-secondary)" : "var(--bg-secondary)",
                  transition: "all 0.3s ease",
                }} />
              ))}
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              {step > 0 && (
                <button onClick={prev} style={{
                  flex: 1, padding: "12px",
                  background: "transparent", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)", color: "var(--text-secondary)",
                  fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600,
                  cursor: "pointer", transition: "all 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-hover)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
                >← Back</button>
              )}
              <button onClick={next} style={{
                flex: 2, padding: "12px",
                background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                border: "none", borderRadius: "var(--radius-md)",
                color: "white", fontSize: 14,
                fontFamily: "var(--font-display)", fontWeight: 700,
                cursor: "pointer", transition: "all 0.2s",
              }}>
                {step === steps.length - 1 ? "Get Started 🚀" : `Next → (${step + 1}/${steps.length})`}
              </button>
            </div>

            <button onClick={skip} style={{
              width: "100%", marginTop: 12, padding: "8px",
              background: "transparent", border: "none",
              color: "var(--text-muted)", fontSize: 13,
              fontFamily: "var(--font-body)", cursor: "pointer",
              transition: "color 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--text-secondary)"}
              onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
            >Skip tour</button>
          </div>
        </div>
      </div>
    </>
  );
}