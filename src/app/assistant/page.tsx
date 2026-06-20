"use client";

import { useAssistantPage, SUGGESTED_QUESTIONS } from "@/hooks/useAssistantPage";
import { getFlagUrl } from "@/lib/countryUtils";
import Image from "next/image";

export default function AssistantPage() {
  const {
    cities, filteredCities, selectedCity, setSelectedCity,
    messages, input, setInput, loading, sendMessage, formatMessage,
    citySearch, setCitySearch, showCityPicker, setShowCityPicker,
    messagesEndRef,
  } = useAssistantPage();

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "24px 32px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <p style={{ fontSize: 12, color: "var(--accent-primary)", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>AI Powered</p>
            <h1 style={{ fontSize: 28, fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em" }}>City Assistant</h1>
          </div>

          <div style={{ position: "relative" }}>
            <button onClick={() => setShowCityPicker(!showCityPicker)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 16px",
              background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)",
              cursor: "pointer", transition: "all 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-accent)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
            >
              {selectedCity ? (
                <>
                  <Image src={getFlagUrl(selectedCity.country)} alt={selectedCity.country} width={24} height={16} style={{ objectFit: "cover", borderRadius: 2 }} />
                  <span style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-primary)" }}>{selectedCity.name}</span>
                </>
              ) : (
                <span style={{ fontSize: 14, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-secondary)" }}>Select a City</span>
              )}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--text-muted)" }}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {showCityPicker && (
              <div style={{
                position: "absolute", top: "calc(100% + 8px)", right: 0, width: 280,
                background: "var(--bg-card)", border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)", boxShadow: "0 16px 40px rgba(0,0,0,0.4)",
                zIndex: 100, overflow: "hidden", animation: "fadeInUp 0.2s ease both",
              }}>
                <div style={{ padding: 12, borderBottom: "1px solid var(--border)" }}>
                  <input
                    value={citySearch} onChange={e => setCitySearch(e.target.value)}
                    placeholder="Search cities..." autoFocus
                    style={{ width: "100%", padding: "8px 12px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", fontSize: 13, fontFamily: "var(--font-body)", color: "var(--text-primary)", outline: "none" }}
                  />
                </div>
                <div style={{ maxHeight: 280, overflowY: "auto" }}>
                  {filteredCities.map(city => (
                    <div key={city.id} onClick={() => { setSelectedCity(city); setShowCityPicker(false); setCitySearch(""); }}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", transition: "background 0.2s", borderBottom: "1px solid var(--border)" }}
                      onMouseEnter={e => e.currentTarget.style.background = "var(--bg-card-hover)"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    >
                      <Image src={getFlagUrl(city.country)} alt={city.country} width={24} height={16} style={{ objectFit: "cover", borderRadius: 2 }} />
                      <div>
                        <div style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600 }}>{city.name}</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{city.country}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={{ flex: 1, maxWidth: 900, width: "100%", margin: "0 auto", padding: "24px 32px", display: "flex", flexDirection: "column" }}>
        {!selectedCity ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, marginBottom: 24, animation: "float 3s ease-in-out infinite" }}>🤖</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, letterSpacing: "-0.03em", marginBottom: 8 }}>Your AI City Expert</h2>
            <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)", fontSize: 16, maxWidth: 400, lineHeight: 1.6, marginBottom: 32 }}>
              Select a city above and ask me anything — from hidden gems to local tips, I know it all.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", maxWidth: 500 }}>
              {cities.slice(0, 6).map(city => (
                <button key={city.id} onClick={() => setSelectedCity(city)} style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "8px 14px",
                  background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 100,
                  cursor: "pointer", transition: "all 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-accent)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
                >
                  <Image src={getFlagUrl(city.country)} alt={city.country} width={20} height={14} style={{ objectFit: "cover", borderRadius: 2 }} />
                  <span style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-secondary)" }}>{city.name}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div style={{ flex: 1, overflowY: "auto", marginBottom: 16, display: "flex", flexDirection: "column", gap: 16 }}>
              {messages.map(message => (
                <div key={message.id} style={{ display: "flex", gap: 12, flexDirection: message.role === "user" ? "row-reverse" : "row", animation: "fadeInUp 0.3s ease both" }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0, background: message.role === "user" ? "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))" : "linear-gradient(135deg, #7c3aed, #4f7cff)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                    {message.role === "user" ? "👤" : "🤖"}
                  </div>
                  <div style={{
                    maxWidth: "75%", padding: "12px 16px",
                    background: message.role === "user" ? "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))" : "var(--bg-card)",
                    border: message.role === "user" ? "none" : "1px solid var(--border)",
                    borderRadius: message.role === "user" ? "18px 4px 18px 18px" : "4px 18px 18px 18px",
                    fontSize: 14, fontFamily: "var(--font-body)", lineHeight: 1.6, color: "var(--text-primary)",
                  }} dangerouslySetInnerHTML={{ __html: formatMessage(message.content) }} />
                </div>
              ))}

              {loading && (
                <div style={{ display: "flex", gap: 12, animation: "fadeIn 0.3s ease both" }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #4f7cff)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🤖</div>
                  <div style={{ padding: "12px 20px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "4px 18px 18px 18px", display: "flex", alignItems: "center", gap: 6 }}>
                    {[0, 1, 2].map(i => (
                      <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-primary)", animation: `pulse-glow 1s ease-in-out ${i * 0.2}s infinite` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length <= 1 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                {SUGGESTED_QUESTIONS.map(q => (
                  <button key={q} onClick={() => sendMessage(q)} style={{
                    padding: "6px 14px", background: "var(--bg-card)", border: "1px solid var(--border)",
                    borderRadius: 100, color: "var(--text-secondary)", fontSize: 12,
                    fontFamily: "var(--font-body)", cursor: "pointer", transition: "all 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-accent)"; e.currentTarget.style.color = "var(--accent-primary)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
                  >{q}</button>
                ))}
              </div>
            )}

            <div style={{ display: "flex", gap: 12, padding: "16px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)" }}>
              <input
                value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
                placeholder={`Ask me anything about ${selectedCity.name}...`}
                style={{ flex: 1, background: "transparent", border: "none", fontSize: 14, fontFamily: "var(--font-body)", color: "var(--text-primary)", outline: "none" }}
              />
              <button onClick={() => sendMessage(input)} disabled={loading || !input.trim()} style={{
                padding: "8px 20px",
                background: loading || !input.trim() ? "var(--bg-secondary)" : "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                border: "none", borderRadius: "var(--radius-md)", color: "white", fontSize: 13,
                fontFamily: "var(--font-display)", fontWeight: 700,
                cursor: loading || !input.trim() ? "not-allowed" : "pointer", transition: "all 0.3s",
              }}>Send</button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}