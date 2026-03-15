import { NextResponse } from "next/server";
import { groq } from "@/lib/groq";
import { PromptResult } from "@/lib/types";

const SYSTEM_PROMPT = `You are Promptly's AI engine. Analyze the user's prompt and return ONLY a valid JSON object with zero markdown, no backticks, no extra text.

Schema:
{
  "score": number (0-100),
  "category": string (one of: coding, creative, analysis, task, writing, other),
  "metrics": {
    "clarity": number (0-100),
    "specificity": number (0-100),
    "context": number (0-100),
    "constraints": number (0-100),
    "output_definition": number (0-100)
  },
  "enhanced_prompt": string,
  "changes_made": [
    { "type": string, "description": string, "impact": "high"|"medium"|"low" }
  ],
  "one_line_verdict": string (max 12 words, honest and direct)
}

Scoring rules:
- Score each metric strictly. Most prompts score 40-70. 90+ is reserved for near-perfect prompts.
- enhanced_prompt must be dramatically better, not just slightly tweaked.
- changes_made must explain WHY each change improves AI comprehension.
- one_line_verdict must be punchy and specific, not generic praise.
`;

// Rate limit: simple in-memory store (resets on server restart)
// Prevents abuse of the public demo endpoint.
const requestCounts = new Map<string, { count: number; reset: number }>();
const DEMO_RATE_LIMIT = 5;  // max 5 calls per IP per hour
const HOUR_MS = 60 * 60 * 1000;

export async function POST(req: Request) {
  try {
    // Basic IP rate limiting
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      req.headers.get("x-real-ip") ??
      "unknown";

    const now = Date.now();
    const record = requestCounts.get(ip);

    if (record) {
      if (now < record.reset) {
        if (record.count >= DEMO_RATE_LIMIT) {
          return NextResponse.json(
            { error: "Demo rate limit reached. Sign up for unlimited access." },
            { status: 429 }
          );
        }
        record.count++;
      } else {
        requestCounts.set(ip, { count: 1, reset: now + HOUR_MS });
      }
    } else {
      requestCounts.set(ip, { count: 1, reset: now + HOUR_MS });
    }

    const body = await req.json();
    const prompt: string = body?.prompt ?? "";

    if (!prompt.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    if (prompt.length > 2000) {
      return NextResponse.json(
        { error: "Demo prompt must be under 2000 characters." },
        { status: 400 }
      );
    }

    // Call Groq — identical model & settings as the authenticated route
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.1,
      max_tokens: 1500,
    });

    const raw = chatCompletion.choices[0]?.message?.content ?? "";
    // Strip any accidental markdown fences the model might emit
    const clean = raw
      .replace(/^```(?:json)?/gm, "")
      .replace(/```$/gm, "")
      .trim();

    const data: PromptResult = JSON.parse(clean);

    return NextResponse.json(data);
  } catch (err) {
    console.error("[enhance-demo] Error:", err);
    return NextResponse.json(
      { error: "Failed to process prompt. Please try again." },
      { status: 500 }
    );
  }
}
