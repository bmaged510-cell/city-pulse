"use client";

import { useState } from "react";
import { useCityNotes } from "@/hooks/useCityNotes";
import { timeAgo } from "@/lib/timeUtils";

interface CityNotesProps {
  cityId: string;
  cityName: string;
}

export default function CityNotes({ cityId, cityName }: CityNotesProps) {
  const { notes, newNote, setNewNote, addNote, deleteNote, editNote } = useCityNotes(cityId);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  const startEdit = (id: string, content: string) => {
    setEditingId(id);
    setEditContent(content);
  };

  const saveEdit = (id: string) => {
    if (editContent.trim()) editNote(id, editContent.trim());
    setEditingId(null);
  };

  return (
    <div style={{
      background: "var(--bg-card)", border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)", padding: 24, marginTop: 24,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <span style={{ fontSize: 20 }}>📝</span>
        <div>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16 }}>My Notes</h3>
          <p style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>Personal notes about {cityName}</p>
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <textarea
          value={newNote}
          onChange={e => setNewNote(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && e.ctrlKey) addNote(); }}
          placeholder={`Add a note about ${cityName}... (Ctrl+Enter to save)`}
          rows={3}
          style={{
            width: "100%", padding: "12px 16px",
            background: "var(--bg-secondary)", border: "1px solid var(--border)",
            borderRadius: "var(--radius-md)", fontSize: 14,
            fontFamily: "var(--font-body)", color: "var(--text-primary)",
            outline: "none", resize: "none", transition: "all 0.2s", lineHeight: 1.6,
          }}
          onFocus={e => e.target.style.borderColor = "var(--border-accent)"}
          onBlur={e => e.target.style.borderColor = "var(--border)"}
        />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
          <span style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
            {notes.length} note{notes.length !== 1 ? "s" : ""} saved locally
          </span>
          <button onClick={addNote} disabled={!newNote.trim()} style={{
            padding: "8px 20px",
            background: !newNote.trim() ? "var(--bg-secondary)" : "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
            border: "none", borderRadius: "var(--radius-md)",
            color: "white", fontSize: 13,
            fontFamily: "var(--font-display)", fontWeight: 700,
            cursor: !newNote.trim() ? "not-allowed" : "pointer", transition: "all 0.3s",
          }}>Save Note</button>
        </div>
      </div>

      {notes.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {notes.map(note => (
            <div key={note.id} style={{
              background: "var(--bg-secondary)", border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)", padding: 16,
              animation: "fadeInUp 0.3s ease both",
            }}>
              {editingId === note.id ? (
                <div>
                  <textarea
                    value={editContent}
                    onChange={e => setEditContent(e.target.value)}
                    autoFocus
                    rows={3}
                    style={{
                      width: "100%", padding: "10px 12px",
                      background: "var(--bg-card)", border: "1px solid var(--border-accent)",
                      borderRadius: "var(--radius-sm)", fontSize: 14,
                      fontFamily: "var(--font-body)", color: "var(--text-primary)",
                      outline: "none", resize: "none", lineHeight: 1.6,
                    }}
                  />
                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <button onClick={() => saveEdit(note.id)} style={{
                      padding: "6px 14px", background: "var(--accent-primary)", border: "none",
                      borderRadius: "var(--radius-sm)", color: "white", fontSize: 12,
                      fontFamily: "var(--font-display)", fontWeight: 600, cursor: "pointer",
                    }}>Save</button>
                    <button onClick={() => setEditingId(null)} style={{
                      padding: "6px 14px", background: "transparent", border: "1px solid var(--border)",
                      borderRadius: "var(--radius-sm)", color: "var(--text-secondary)", fontSize: 12,
                      fontFamily: "var(--font-display)", fontWeight: 600, cursor: "pointer",
                    }}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: 14, fontFamily: "var(--font-body)", lineHeight: 1.6, color: "var(--text-primary)", marginBottom: 10 }}>{note.content}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>{timeAgo(note.createdAt)}</span>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => startEdit(note.id, note.content)} style={{
                        padding: "4px 10px", background: "transparent",
                        border: "1px solid var(--border)", borderRadius: "var(--radius-sm)",
                        color: "var(--text-muted)", fontSize: 11,
                        fontFamily: "var(--font-body)", cursor: "pointer", transition: "all 0.2s",
                      }}
                        onMouseEnter={e => e.currentTarget.style.color = "var(--accent-primary)"}
                        onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
                      >Edit</button>
                      <button onClick={() => deleteNote(note.id)} style={{
                        padding: "4px 10px", background: "transparent",
                        border: "1px solid var(--border)", borderRadius: "var(--radius-sm)",
                        color: "var(--text-muted)", fontSize: 11,
                        fontFamily: "var(--font-body)", cursor: "pointer", transition: "all 0.2s",
                      }}
                        onMouseEnter={e => e.currentTarget.style.color = "#e24b4a"}
                        onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
                      >Delete</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {notes.length === 0 && (
        <div style={{ textAlign: "center", padding: "24px 0", color: "var(--text-muted)", fontFamily: "var(--font-body)", fontSize: 13 }}>
          No notes yet. Add your first note about {cityName}!
        </div>
      )}
    </div>
  );
}