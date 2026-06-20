# 🌍 CityPulse — Feel the City

> Real-time urban intelligence platform. Discover what's happening in any city right now.

![CityPulse](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![Supabase](https://img.shields.io/badge/Supabase-realtime-green?style=for-the-badge&logo=supabase)
![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-blue?style=for-the-badge&logo=tailwindcss)
![Gemini](https://img.shields.io/badge/Google-Gemini_AI-orange?style=for-the-badge&logo=google)

## 🚀 Live Demo
[citypulse.vercel.app](https://citypulse.vercel.app) *(coming soon)*

---

## ✨ Features

### 🗺️ World Map
- Interactive world map with 61+ cities tracked live
- Click any city marker to explore it instantly
- Real-time pinging markers with custom design

### 🏙️ City Dashboard
- Live local time & date for any city
- Real-time weather (temperature, humidity, wind)
- Crowd busyness levels throughout the day
- Population & timezone data

### 🤖 AI Itinerary Generator
- Gemini AI generates a personalized one-day itinerary
- Adapts to current local time and weather conditions
- Insider tips for each location
- Regenerate for different experiences

### 💬 AI City Assistant
- Chat with an AI expert about any city
- Powered by Google Gemini 1.5 Flash
- Context-aware responses based on city data
- Suggested questions for quick exploration

### ⚖️ City Comparison
- Compare any two cities side by side
- Visual bar charts for population, weather, busyness
- Real-time weather comparison
- Head-to-head statistics

### 📍 Real-time Moments
- Share moments from any city in real-time
- Live updates via Supabase Realtime
- Community-driven city content

### 🔐 Authentication
- Email/password signup & login
- Protected routes & user profiles
- Editable username

### 📊 Dashboard
- Global activity charts (Recharts)
- User distribution by region (Pie chart)
- Top cities by population ranking

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS |
| Backend | Next.js API Routes, Supabase |
| Database | PostgreSQL (Supabase) |
| Auth | Supabase Auth |
| Realtime | Supabase Realtime |
| AI | Google Gemini 1.5 Flash |
| Maps | Leaflet.js, React-Leaflet |
| Charts | Recharts |
| Weather | OpenWeatherMap API |
| Flags | FlagCDN |
| Deploy | Vercel |

---

## 🏗️ Project Structure

src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── chat/          # AI City Assistant
│   │   ├── itinerary/     # AI Itinerary Generator
│   │   └── weather/       # Weather API
│   ├── assistant/         # AI Assistant Page
│   ├── auth/              # Login & Signup
│   ├── city/[id]/         # City Detail Page
│   ├── compare/           # City Comparison
│   ├── dashboard/         # User Dashboard
│   ├── explore/           # Explore All Cities
│   ├── map/               # World Map
│   └── profile/           # User Profile
├── components/
│   ├── city/              # City Components
│   ├── map/               # Map Components
│   └── ui/                # Shared UI (Navbar)
├── hooks/                 # Custom React Hooks
├── lib/                   # Utilities & Config
├── services/              # API Service Layer
└── types/                 # TypeScript Types



---

## ⚙️ Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (free)
- Google Gemini API key (free)
- OpenWeatherMap API key (free)

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/city-pulse.git
cd city-pulse

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Fill in your API keys

# Run the development server
npm run dev
```

### Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
OPENWEATHER_API_KEY=your_openweather_api_key
```

---

## 🗄️ Database Schema

```sql
-- Users profiles
profiles (id, username, avatar_url, created_at)

-- Cities worldwide
cities (id, name, country, lat, lng, timezone, population)

-- Real-time moments
moments (id, user_id, city_id, content, likes, created_at)

-- City statistics
city_stats (id, city_id, active_users, busyness_score, trending_area)
```

---

## 🚀 Deployment

This project is deployed on **Vercel** with zero configuration:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Add environment variables in Vercel dashboard under **Settings → Environment Variables**.

---

## 🎯 What I Learned

- Building **real-time applications** with Supabase Realtime and PostgreSQL
- Integrating **AI APIs** (Google Gemini) for dynamic content generation
- **Clean architecture** with service layers, custom hooks, and TypeScript
- **Geospatial data** visualization with Leaflet.js
- **Next.js App Router** with server and client components
- **Row Level Security** (RLS) in PostgreSQL
- Building **production-ready** full-stack applications

---

## 👨‍💻 Author

**Bavly Maged**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [linkedin.com/in/YOUR_PROFILE](https://linkedin.com/in/YOUR_PROFILE)

---

## 📄 License

MIT License — feel free to use this project for learning or inspiration.

---

*Built with ❤️ using Next.js, Supabase