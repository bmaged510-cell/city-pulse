import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import { Toaster } from "sonner";
import CommandPalette from "@/components/ui/CommandPalette";
import OnboardingTour from "@/components/ui/OnboardingTour";
export const metadata: Metadata = {
  title: "CityPulse — Feel the City",
  description: "Real-time urban intelligence. Discover what's happening in any city right now.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="noise-overlay" />
        <Navbar />
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
<CommandPalette />   
          <OnboardingTour />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
            },
          }}
        />
      </body>
    </html>
  );
}