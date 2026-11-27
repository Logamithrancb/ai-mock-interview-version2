import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";

/**
 * Multi-provider AI abstraction.
 * Switchable via AI_PROVIDER in .env.local ("gemini" | "openai" | "anthropic").
 */
export function getChatModel() {
  const provider = process.env.AI_PROVIDER || "gemini";

  if (provider === "openai" && process.env.OPENAI_API_KEY) {
    const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });
    return openai("gpt-4o-mini");
  }

  if (provider === "anthropic" && process.env.ANTHROPIC_API_KEY) {
    const anthropic = createAnthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    return anthropic("claude-3-5-haiku-20241022");
  }

  // Default to Google Gemini
  if (process.env.GEMINI_API_KEY) {
    const google = createGoogleGenerativeAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
    return google("gemini-1.5-flash");
  }

  return null;
}

/**
 * Returns the active embedding model provider.
 */
export function getEmbeddingModel() {
  if (process.env.OPENAI_API_KEY) {
    const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });
    return openai.embedding("text-embedding-3-small");
  }

  if (process.env.GEMINI_API_KEY) {
    const google = createGoogleGenerativeAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
    return google.textEmbeddingModel("text-embedding-004");
  }

  return null;
}
