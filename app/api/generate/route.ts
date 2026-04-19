import { NextRequest, NextResponse } from "next/server";

let openaiClient: import("openai").default | null = null;

async function getClient() {
  if (!openaiClient) {
    const OpenAI = (await import("openai")).default;
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });
  }
  return openaiClient;
}

const SYSTEM_PROMPT = `You are an expert education data analyst. Analyze the student performance data provided and generate a comprehensive report including:
1) Class overview and grade distribution statistics
2) At-risk student identification with specific risk factors and warning signs
3) Topic-by-topic difficulty analysis (which concepts students struggle with most)
4) Trend analysis and patterns across time periods
5) Specific, actionable intervention recommendations with resource links
Use data-driven insights. Format as a structured professional report with clear sections.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.5,
      max_tokens: 2000,
    });
    const text = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ text });
  } catch (err: unknown) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Generation failed. Please try again." }, { status: 500 });
  }
}
