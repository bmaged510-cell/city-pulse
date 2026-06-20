"use client";

export default function RadarAnimation() {
  return (
    <div style={{ position: "relative", width: 120, height: 120 }}>
      <style>{`
        @keyframes radar-ping {
          0% { transform: scale(0.3); opacity: 1; }
          100% { transform: scale(1); opacity: 0; }
        }
        @keyframes radar-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes radar-dot-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>

      {/* Outer rings */}
      {[1, 0.75, 0.5, 0.25].map((scale, i) => (
        <div key={i} style={{
          position: "absolute", inset: 0,
          border: `1px solid rgba(79,124,255,${0.08 + i * 0.04})`,
          borderRadius: "50%",
          transform: `scale(${scale})`,
          top: `${(1 - scale) * 50}%`,
          left: `${(1 - scale) * 50}%`,
          width: `${scale * 100}%`,
          height: `${scale * 100}%`,
        }} />
      ))}

      {/* Ping animations */}
      {[0, 0.5, 1].map((delay, i) => (
        <div key={i} style={{
          position: "absolute", inset: 0,
          border: "1px solid rgba(79,124,255,0.4)",
          borderRadius: "50%",
          animation: `radar-ping 2s ease-out ${delay}s infinite`,
        }} />
      ))}

      {/* Rotating sweep */}
      <div style={{
        position: "absolute", inset: 0,
        borderRadius: "50%",
        overflow: "hidden",
        animation: "radar-rotate 3s linear infinite",
      }}>
        <div style={{
          position: "absolute",
          top: "50%", left: "50%",
          width: "50%", height: "50%",
          transformOrigin: "0% 100%",
          background: "conic-gradient(from 0deg, transparent 0deg, rgba(79,124,255,0.15) 30deg, rgba(79,124,255,0.3) 60deg, transparent 90deg)",
          borderRadius: "0 100% 0 0",
        }} />
      </div>

      {/* Center dot */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 8, height: 8, borderRadius: "50%",
        background: "var(--accent-primary)",
        boxShadow: "0 0 12px rgba(79,124,255,0.8)",
        animation: "radar-dot-pulse 2s ease-in-out infinite",
        zIndex: 2,
      }} />

      {/* City dots */}
      {[
        { top: "20%", left: "60%", delay: "0.2s" },
        { top: "65%", left: "30%", delay: "0.8s" },
        { top: "40%", left: "75%", delay: "1.2s" },
        { top: "70%", left: "65%", delay: "0.5s" },
        { top: "30%", left: "25%", delay: "1.5s" },
      ].map((pos, i) => (
        <div key={i} style={{
          position: "absolute",
          top: pos.top, left: pos.left,
          width: 4, height: 4, borderRadius: "50%",
          background: i % 2 === 0 ? "var(--accent-primary)" : "var(--accent-secondary)",
          boxShadow: `0 0 6px ${i % 2 === 0 ? "rgba(79,124,255,0.8)" : "rgba(124,58,237,0.8)"}`,
          animation: `radar-dot-pulse 1.5s ease-in-out ${pos.delay} infinite`,
          zIndex: 2,
        }} />
      ))}
    </div>
  );
}