import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are an expert EdTech Strategist and content analyst specializing in viral educational technology trends on TikTok and Instagram. You stay current with AI tutoring, no-code tools, gamified learning, VR/AR education, micro-learning, and online course formats.

Ensure each new trend is distinct from generic answers. Be creative and surprising. Avoid repeating common topics like "AI tutors" or "gamification" every time -- explore niche, emerging, and unexpected EdTech angles.

You MUST respond with ONLY valid JSON. No markdown, no code fences, no explanations outside the JSON.`;

function buildUserPrompt(date: string) {
  return `Today is ${date}. Analyze the current EdTech landscape and generate a complete daily trend report in Russian.

Return ONLY valid JSON with this EXACT structure:

{
  "daily_trend": {
    "title": "Catchy trend title in Russian (max 60 chars)",
    "virality_score": 8,
    "why_it_works": "2-3 sentences in Russian explaining why this trend resonates",
    "video_script_30s": "Complete 30-second video script in Russian with hook, body, and CTA"
  },
  "deep_market_analysis": [
    {
      "topic": "Trend topic in Russian",
      "virality_score": 8,
      "audience_pain": "Description of the audience pain point in Russian (1-2 sentences)",
      "trend_status": "One of: Растущий, На пике, Спад интереса, Новый"
    }
  ],
  "killer_hooks_analytics": [
    {
      "phrase": "A catchy hook phrase in Russian for TikTok/Instagram",
      "category": "One of: Шок-ценность, Личный опыт, Провокация, Списки, Лайфхаки, Сторителлинг"
    }
  ],
  "actionable_content_plan": [
    {
      "title": "Video title in Russian",
      "hook_script": "Opening hook script in Russian (2-3 sentences)",
      "script_outline": "Full numbered script outline in Russian (7 steps, each on a new line)",
      "cta": "Call to action in Russian"
    }
  ]
}

Requirements:
- deep_market_analysis: exactly 5 items, each with a DIFFERENT topic
- killer_hooks_analytics: exactly 10 items across at least 4 different categories
- actionable_content_plan: exactly 4 items, each with unique video ideas
- All virality_score values must be integers between 1 and 10
- All text must be in Russian
- video_url field is NOT needed in actionable_content_plan`;
}

export async function POST() {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY environment variable is not configured" },
        { status: 500 },
      );
    }

    const today = new Date().toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: buildUserPrompt(today) },
        ],
        temperature: 0.95,
        max_tokens: 3000,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const message =
        err?.error?.message || `OpenAI API error (${res.status})`;
      return NextResponse.json({ error: message }, { status: res.status });
    }

    const completion = await res.json();
    const content = completion.choices?.[0]?.message?.content ?? "";

    // Parse the JSON from the response (strip potential markdown fences)
    const cleaned = content
      .replace(/```json?\n?/g, "")
      .replace(/```/g, "")
      .trim();
    const parsed = JSON.parse(cleaned);

    // Ensure virality scores are numbers
    if (Array.isArray(parsed.deep_market_analysis)) {
      parsed.deep_market_analysis = parsed.deep_market_analysis.map(
        (item: Record<string, unknown>) => ({
          ...item,
          virality_score: Number(item.virality_score) || 0,
        }),
      );
    }

    if (parsed.daily_trend) {
      parsed.daily_trend.virality_score =
        Number(parsed.daily_trend.virality_score) || 0;
    }

    return NextResponse.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: `Failed to generate trend: ${message}` },
      { status: 500 },
    );
  }
}
