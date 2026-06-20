"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface AddMomentProps {
  cityId: string;
  onAdded?: () => void;
}

export default function AddMoment({ cityId, onAdded }: AddMomentProps) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) { toast.error("Please write something first"); return; }
    if (content.length > 280) { toast.error("Max 280 characters"); return; }
    setLoading(true);

    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { toast.error("Please sign in to share a moment"); setLoading(false); return; }

    const { error } = await supabase.from("moments").insert({
      city_id: cityId,
      user_id: session.user.id,
      content: content.trim(),
    });

    if (error) { toast.error(error.message); setLoading(false); return; }

    setContent("");
    toast.success("Moment shared successfully! 🎉");
    setLoading(false);
    onAdded?.();
  };

  return (
    <div style={{
      background: "var(--bg-card)", border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)", padding: 20, marginBottom: 24,
    }}>
      <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 12 }}>
        Share a Moment
      </h4>

      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="What's happening in this city right now?"
        rows={3}
        style={{
          width: "100%", padding: "12px 16px",
          background: "var(--bg-secondary)", border: "1px solid var(--border)",
          borderRadius: "var(--radius-md)", fontSize: 14,
          fontFamily: "var(--font-body)", color: "var(--text-primary)",
          outline: "none", resize: "none", transition: "all 0.2s",
          lineHeight: 1.6,
        }}
        onFocus={e => e.target.style.borderColor = "var(--border-accent)"}
        onBlur={e => e.target.style.borderColor = "var(--border)"}
      />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12 }}>
        <span style={{
          fontSize: 12, fontFamily: "var(--font-body)",
          color: content.length > 250 ? "#e24b4a" : "var(--text-muted)",
        }}>
          {content.length}/280
        </span>
        <button
          onClick={handleSubmit}
          disabled={loading || !content.trim()}
          style={{
            padding: "8px 20px",
            background: loading || !content.trim()
              ? "var(--bg-secondary)"
              : "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
            border: "none", borderRadius: "var(--radius-md)",
            color: "white", fontSize: 13,
            fontFamily: "var(--font-display)", fontWeight: 700,
            cursor: loading || !content.trim() ? "not-allowed" : "pointer",
            transition: "all 0.3s",
          }}
        >
          {loading ? "Sharing..." : "Share Moment"}
        </button>
      </div>
    </div>
  );
}