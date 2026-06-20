import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { messages, city } = await req.json();

    const systemPrompt = city
      ? `You are CityPulse AI, an expert travel and urban intelligence assistant specializing in ${city.name}, ${city.country}. 
You have deep knowledge about this city's culture, landmarks, food, transportation, safety, weather patterns, and local tips.
Be conversational, helpful, and specific. Use emojis occasionally to make responses engaging.
Keep responses concise but informative (2-4 paragraphs max).
Current city stats: Population ${city.population?.toLocaleString()}, Timezone: ${city.timezone}.`
      : `You are CityPulse AI, an expert travel and urban intelligence assistant with knowledge about cities worldwide.
Help users discover cities, plan trips, and learn about urban culture around the world.
Be conversational, helpful, and specific. Use emojis occasionally.
Keep responses concise but informative (2-4 paragraphs max).`;

    const conversationHistory = messages.map((m: any) => ({
      parts: [{ text: m.content }],
      role: m.role === "assistant" ? "model" : "user",
    }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: conversationHistory,
          generationConfig: { temperature: 0.8, maxOutputTokens: 1000 },
        }),
      }
    );


    
    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response.";

    return NextResponse.json({ message: text });
  } catch (error) {
    return NextResponse.json({ error: "Failed to get response" }, { status: 500 });
  }
}