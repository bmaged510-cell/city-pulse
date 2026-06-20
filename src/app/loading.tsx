export default function Loading() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{
          width: 48, height: 48, borderRadius: "50%",
          border: "2px solid var(--border)",
          borderTop: "2px solid var(--accent-primary)",
          animation: "spin-slow 0.8s linear infinite",
          margin: "0 auto 16px",
        }} />
        <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)", fontSize: 14 }}>
          Loading...
        </p>
      </div>
    </div>
  );
}