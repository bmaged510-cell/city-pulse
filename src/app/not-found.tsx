import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(79,124,255,0.06) 0%, transparent 70%)",
      }} />
      <div style={{ textAlign: "center", animation: "fadeInUp 0.6s ease both" }}>
        <div style={{
          fontSize: "clamp(80px, 15vw, 160px)",
          fontFamily: "var(--font-display)", fontWeight: 800,
          letterSpacing: "-0.06em", lineHeight: 1,
          background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(79,124,255,0.3) 100%)",
          WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
          marginBottom: 16,
        }}>404</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(24px, 4vw, 36px)", letterSpacing: "-0.03em", marginBottom: 12 }}>
          City not found
        </h1>
        <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)", fontSize: 16, maxWidth: 400, margin: "0 auto 32px", lineHeight: 1.6 }}>
          Looks like this destination doesn't exist on our map yet. Explore the cities we do have.
        </p>
        <Link href="/" style={{ textDecoration: "none" }}>
          <button className="btn-primary">
            <span>← Back to CityPulse</span>
          </button>
        </Link>
      </div>
    </main>
  );
}