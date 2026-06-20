import { useEffect, useRef, useState } from "react";
import { getAllCities } from "@/services/cityService";
import type { City } from "@/types";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export const SUGGESTED_QUESTIONS = [
  "What's the best time to visit?",
  "What are the must-see attractions?",
  "What's the local food like?",
  "How's the public transport?",
  "Is it safe for tourists?",
  "What's the weather like?",
];

export function useAssistantPage() {
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [citySearch, setCitySearch] = useState("");
  const [showCityPicker, setShowCityPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getAllCities().then(setCities);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (selectedCity) {
      setMessages([{
        id: "welcome",
        role: "assistant",
        content: `Hello! I'm your CityPulse AI assistant for **${selectedCity.name}**, ${selectedCity.country}. 🌍\n\nI can help you with everything about this city — from hidden gems and local food to transportation and safety tips. What would you like to know?`,
        timestamp: new Date(),
      }]);
    }
  }, [selectedCity]);

  const filteredCities = citySearch
    ? cities.filter(c => c.name.toLowerCase().includes(citySearch.toLowerCase()) || c.country.toLowerCase().includes(citySearch.toLowerCase()))
    : cities.slice(0, 20);

  const sendMessage = async (content: string) => {
    if (!content.trim() || loading) return;
    const userMessage: Message = { id: Date.now().toString(), role: "user", content: content.trim(), timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content })),
          city: selectedCity,
        }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: "assistant", content: data.message || "Sorry, I couldn't respond.", timestamp: new Date() }]);
    } catch {
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: "assistant", content: "Sorry, something went wrong. Please try again.", timestamp: new Date() }]);
    }
    setLoading(false);
  };

  const formatMessage = (content: string) => content
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>');

  return {
    cities, filteredCities, selectedCity, setSelectedCity,
    messages, input, setInput, loading, sendMessage, formatMessage,
    citySearch, setCitySearch, showCityPicker, setShowCityPicker,
    messagesEndRef,
  };
}