export function SkeletonCard() {
  return (
    <div style={{
      background: "var(--bg-card)", border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)", padding: 24, overflow: "hidden",
      position: "relative",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--bg-secondary)" }} className="skeleton" />
        <div style={{ width: 48, height: 22, borderRadius: 100, background: "var(--bg-secondary)" }} className="skeleton" />
      </div>
      <div style={{ width: "60%", height: 20, borderRadius: 6, background: "var(--bg-secondary)", marginBottom: 8 }} className="skeleton" />
      <div style={{ width: "40%", height: 14, borderRadius: 6, background: "var(--bg-secondary)", marginBottom: 20 }} className="skeleton" />
      <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16, display: "flex", justifyContent: "space-between" }}>
        <div style={{ width: "30%", height: 14, borderRadius: 6, background: "var(--bg-secondary)" }} className="skeleton" />
        <div style={{ width: "30%", height: 14, borderRadius: 6, background: "var(--bg-secondary)" }} className="skeleton" />
      </div>
    </div>
  );
}

export function SkeletonText({ width = "100%", height = 14 }: { width?: string | number; height?: number }) {
  return (
    <div style={{ width, height, borderRadius: 6, background: "var(--bg-secondary)" }} className="skeleton" />
  );
}

export function SkeletonCity() {
  return (
    <div style={{
      background: "var(--bg-card)", border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)", padding: 20, overflow: "hidden",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ width: 36, height: 24, borderRadius: 4, background: "var(--bg-secondary)" }} className="skeleton" />
        <div style={{ width: 40, height: 18, borderRadius: 100, background: "var(--bg-secondary)" }} className="skeleton" />
      </div>
      <div style={{ width: "55%", height: 18, borderRadius: 6, background: "var(--bg-secondary)", marginBottom: 6 }} className="skeleton" />
      <div style={{ width: "35%", height: 12, borderRadius: 6, background: "var(--bg-secondary)", marginBottom: 16 }} className="skeleton" />
      <div style={{ borderTop: "1px solid var(--border)", paddingTop: 12, display: "flex", justifyContent: "space-between" }}>
        <div style={{ width: "28%", height: 12, borderRadius: 6, background: "var(--bg-secondary)" }} className="skeleton" />
        <div style={{ width: "28%", height: 12, borderRadius: 6, background: "var(--bg-secondary)" }} className="skeleton" />
      </div>
    </div>
  );
}

export function SkeletonStat() {
  return (
    <div style={{
      background: "var(--bg-card)", border: "1px solid var(--border)",
      borderRadius: "var(--radius-md)", padding: 20,
    }}>
      <div style={{ width: "60%", height: 11, borderRadius: 6, background: "var(--bg-secondary)", marginBottom: 12 }} className="skeleton" />
      <div style={{ width: "40%", height: 28, borderRadius: 6, background: "var(--bg-secondary)" }} className="skeleton" />
    </div>
  );
}