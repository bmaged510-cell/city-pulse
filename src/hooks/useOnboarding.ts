import { useEffect, useState } from "react";

export interface TourStep {
  id: string;
  title: string;
  description: string;
  emoji: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: "welcome",
    title: "Welcome to CityPulse! 🌍",
    description: "Your real-time urban intelligence platform. Discover what's happening in any city right now.",
    emoji: "🌍",
  },
  {
    id: "search",
    title: "Search Any City",
    description: "Type any city name in the search bar to explore it instantly. We track 61+ cities worldwide.",
    emoji: "🔍",
  },
  {
    id: "map",
    title: "Interactive World Map",
    description: "Visit the World Map to see all cities as live markers. Click any marker to explore that city.",
    emoji: "🗺️",
  },
  {
    id: "ai",
    title: "AI-Powered Features",
    description: "Get a personalized AI itinerary for any city, or chat with our AI assistant for local tips.",
    emoji: "🤖",
  },
  {
    id: "compare",
    title: "Compare Cities",
    description: "Pick two cities and compare them side by side — weather, population, busyness, and more.",
    emoji: "⚖️",
  },
  {
    id: "command",
    title: "Quick Navigation",
    description: "Press ⌘K (or Ctrl+K) anytime to open the command palette and jump anywhere instantly.",
    emoji: "⌨️",
  },
];

export function useOnboarding() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const seen = localStorage.getItem("citypulse_onboarded");
    if (!seen) {
      setTimeout(() => setShow(true), 1500);
    }
  }, []);

  const next = () => {
    if (step < TOUR_STEPS.length - 1) {
      setStep(s => s + 1);
    } else {
      finish();
    }
  };

  const prev = () => {
    if (step > 0) setStep(s => s - 1);
  };

  const finish = () => {
    localStorage.setItem("citypulse_onboarded", "true");
    setShow(false);
  };

  const skip = () => finish();

  const reset = () => {
    localStorage.removeItem("citypulse_onboarded");
    setStep(0);
    setShow(true);
  };

  return { show, step, steps: TOUR_STEPS, next, prev, finish, skip, reset };
}