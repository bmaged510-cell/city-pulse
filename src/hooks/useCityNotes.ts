import { useState, useEffect } from "react";

export interface CityNote {
  id: string;
  cityId: string;
  content: string;
  createdAt: string;
}

export function useCityNotes(cityId: string) {
  const [notes, setNotes] = useState<CityNote[]>([]);
  const [newNote, setNewNote] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(`citypulse_notes_${cityId}`);
      if (stored) setNotes(JSON.parse(stored));
    } catch { }
  }, [cityId]);

  const saveNotes = (updated: CityNote[]) => {
    localStorage.setItem(`citypulse_notes_${cityId}`, JSON.stringify(updated));
    setNotes(updated);
  };

  const addNote = () => {
    if (!newNote.trim()) return;
    const note: CityNote = {
      id: Date.now().toString(),
      cityId,
      content: newNote.trim(),
      createdAt: new Date().toISOString(),
    };
    saveNotes([note, ...notes]);
    setNewNote("");
  };

  const deleteNote = (id: string) => {
    saveNotes(notes.filter(n => n.id !== id));
  };

  const editNote = (id: string, content: string) => {
    saveNotes(notes.map(n => n.id === id ? { ...n, content } : n));
  };

  return { notes, newNote, setNewNote, addNote, deleteNote, editNote };
}