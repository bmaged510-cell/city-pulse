"use client";

import { useCommandPalette } from "@/hooks/useCommandPalette";
import { useEffect, useRef } from "react";

export default function CommandPalette() {
  const { open, setOpen, query, setQuery, allCommands, selectedIndex, setSelectedIndex } = useCommandPalette();
  const inputRef = useRef<HTMLInputElement>(null);
  const selectedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    selectedRef.current?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  if (!open) return null;

  const categories = {
    navigation: allCommands.filter(c => c.category === "navigation"),
    city: allCommands.filter(c => c.category === "city"),
  };

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(4px)", zIndex: 200, animation: "fadeIn 0.15s ease both",
        }}
      />
      <div style={{
        position: "fixed", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: "90%", maxWidth: 580, zIndex: 201,
        animation: "fadeInUp 0.2s ease both",
      }}>
        <div style={{
          background: "var(--bg-card)", border: "1px solid var(--border)",
          borderRadius: "var(--radius-xl)", overflow: "hidden",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--text-muted)", flexShrink: 0 }}>
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search cities, pages, or actions..."
              style={{
                flex: 1, background: "transparent", border: "none", outline: "none",
                fontSize: 16, fontFamily: "var(--font-body)", color: "var(--text-primary)",
              }}
            />
            <kbd style={{
              padding: "3px 8px", borderRadius: 6, fontSize: 11,
              background: "var(--bg-secondary)", border: "1px solid var(--border)",
              color: "var(--text-muted)", fontFamily: "var(--font-body)",
            }}>ESC</kbd>
          </div>

          <div style={{ maxHeight: 400, overflowY: "auto", padding: "8px 0" }}>
            {allCommands.length === 0 ? (
              <div style={{ padding: "32px", textAlign: "center", color: "var(--text-muted)", fontFamily: "var(--font-body)", fontSize: 14 }}>
                No results for "{query}"
              </div>
            ) : (
              <>
                {categories.city.length > 0 && (
                  <div>
                    <div style={{ padding: "6px 16px 4px", fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>Cities</div>
                    {categories.city.map((cmd, i) => {
                      const globalIndex = allCommands.indexOf(cmd);
                      return (
                        <div
                          key={cmd.id}
                          ref={globalIndex === selectedIndex ? selectedRef : null}
                          onClick={() => { cmd.action(); setQuery(""); }}
                          onMouseEnter={() => setSelectedIndex(globalIndex)}
                          style={{
                            display: "flex", alignItems: "center", gap: 12,
                            padding: "10px 16px", cursor: "pointer", transition: "background 0.1s",
                            background: globalIndex === selectedIndex ? "var(--accent-glow)" : "transparent",
                            borderLeft: globalIndex === selectedIndex ? "2px solid var(--accent-primary)" : "2px solid transparent",
                          }}
                        >
                          <span style={{ fontSize: 18, width: 28, textAlign: "center" }}>🏙</span>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-primary)" }}>{cmd.label}</div>
                            {cmd.description && <div style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{cmd.description}</div>}
                          </div>
                          <kbd style={{ padding: "2px 6px", borderRadius: 4, fontSize: 11, background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>↵</kbd>
                        </div>
                      );
                    })}
                  </div>
                )}

                {categories.navigation.length > 0 && (
                  <div>
                    <div style={{ padding: "6px 16px 4px", fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>Navigation</div>
                    {categories.navigation.map((cmd) => {
                      const globalIndex = allCommands.indexOf(cmd);
                      return (
                        <div
                          key={cmd.id}
                          ref={globalIndex === selectedIndex ? selectedRef : null}
                          onClick={() => { cmd.action(); setQuery(""); }}
                          onMouseEnter={() => setSelectedIndex(globalIndex)}
                          style={{
                            display: "flex", alignItems: "center", gap: 12,
                            padding: "10px 16px", cursor: "pointer", transition: "background 0.1s",
                            background: globalIndex === selectedIndex ? "var(--accent-glow)" : "transparent",
                            borderLeft: globalIndex === selectedIndex ? "2px solid var(--accent-primary)" : "2px solid transparent",
                          }}
                        >
                          <span style={{ fontSize: 18, width: 28, textAlign: "center" }}>{cmd.icon}</span>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-primary)" }}>{cmd.label}</div>
                            {cmd.description && <div style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{cmd.description}</div>}
                          </div>
                          <kbd style={{ padding: "2px 6px", borderRadius: 4, fontSize: 11, background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>↵</kbd>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          <div style={{ padding: "10px 16px", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 16 }}>
            {[
              { key: "↑↓", label: "navigate" },
              { key: "↵", label: "select" },
              { key: "ESC", label: "close" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <kbd style={{ padding: "2px 6px", borderRadius: 4, fontSize: 11, background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{item.key}</kbd>
                <span style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{item.label}</span>
              </div>
            ))}
            <div style={{ marginLeft: "auto", fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
              <kbd style={{ padding: "2px 6px", borderRadius: 4, fontSize: 11, background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-muted)", fontFamily: "var(--font-body)", marginRight: 4 }}>⌘K</kbd>
              to open
            </div>
          </div>
        </div>
      </div>
    </>
  );
}