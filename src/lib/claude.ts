import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const MODEL = "claude-sonnet-4-6";

const SYSTEM_PROMPT = `You are a waste classification assistant. Classify waste items for proper disposal. Always respond in valid JSON only — no markdown, no extra text.`;

const SCHEMA = `{
  "item_name": "<inferred item name>",
  "category": "<Recyclable | Organic | Hazardous | General Waste | E-Waste | Unknown>",
  "confidence": "<High | Medium | Low>",
  "reason": "<2-3 sentence explanation>",
  "disposal_tips": ["<tip 1>", "<tip 2>", "<tip 3>"]
}`;

export interface ClassificationResponse {
  item_name: string;
  category: "Recyclable" | "Organic" | "Hazardous" | "General Waste" | "E-Waste" | "Unknown";
  confidence: "High" | "Medium" | "Low";
  score: number; // 0–100
  reason: string;
  disposal_tips: string[];
}

async function callClaude(messages: Anthropic.MessageParam[]): Promise<ClassificationResponse> {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 512,
    system: SYSTEM_PROMPT,
    messages,
  });
  const text = response.content[0].type === "text" ? response.content[0].text : "";
  return JSON.parse(text) as ClassificationResponse;
}

export function classifyByImage(base64Jpeg: string): Promise<ClassificationResponse> {
  return callClaude([
    {
      role: "user",
      content: [
        { type: "image", source: { type: "base64", media_type: "image/jpeg", data: base64Jpeg } },
        { type: "text", text: `Classify the waste item in this image. Respond with:\n${SCHEMA}` },
      ],
    },
  ]);
}

export function classifyByText(itemName: string): Promise<ClassificationResponse> {
  return callClaude([
    {
      role: "user",
      content: `Classify this waste item: "${itemName}"\nRespond with:\n${SCHEMA}`,
    },
  ]);
}
