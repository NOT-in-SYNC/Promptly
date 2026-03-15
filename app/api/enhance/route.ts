import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { groq } from "@/lib/groq";
import { supabase } from "@/lib/supabase";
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

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Call Groq API
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.1,
      max_tokens: 1500,
    });

    const responseContent = chatCompletion.choices[0]?.message?.content || "";
    const cleanJSON = responseContent.replace(/```json/g, "").replace(/```/g, "").trim();
    const parsedData: PromptResult = JSON.parse(cleanJSON);

    // Save to Supabase
    const { error: dbError } = await supabase.from("prompts").insert({
      user_id: userId,
      original_prompt: prompt,
      enhanced_prompt: parsedData.enhanced_prompt,
      score: parsedData.score,
      category: parsedData.category,
      metrics: parsedData.metrics,
      changes_made: parsedData.changes_made,
      one_line_verdict: parsedData.one_line_verdict,
    });

    if (dbError) {
      console.error("Supabase insert error:", dbError);
    }

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to process prompt" }, { status: 500 });
  }
}
