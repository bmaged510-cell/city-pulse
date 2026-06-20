import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { city, country, timezone, population, time, weather } = await req.json();

    const prompt = `You are a local expert for ${city}, ${country}. 
Generate a personalized one-day itinerary for someone visiting ${city} right now.

City details:
- Local time: ${time}
- Population: ${population?.toLocaleString()}
- Timezone: ${timezone}
${weather ? `- Weather: ${weather.description}, ${weather.temp}°C, humidity ${weather.humidity}%` : ""}

Generate a detailed itinerary with exactly 5 stops. For each stop provide:
1. Time of visit
2. Place name
3. Why it's special
4. Insider tip

Respond ONLY with a JSON array, no markdown, no explanation:
[
  {
    "time": "9:00 AM",
    "place": "Place Name",
    "description": "Why it's special (2 sentences)",
    "tip": "Insider tip"
  }
]`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.8, maxOutputTokens: 1000 },
        }),
      }
    );

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const clean = text.replace(/```json|```/g, "").trim();
    const itinerary = JSON.parse(clean);

    return NextResponse.json({ itinerary });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate itinerary" }, { status: 500 });
  }
}