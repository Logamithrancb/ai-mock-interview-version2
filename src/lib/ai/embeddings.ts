import { embedMany } from "ai";
import { getEmbeddingModel } from "@/lib/ai/providers";
import { type IParsedResumeData } from "@/lib/db/models";

export interface ResumeChunk {
  chunkIndex: number;
  chunkText: string;
  sectionType: "summary" | "skill" | "project" | "experience";
}

/**
 * Partitions parsed resume into logical semantic chunks for vectorization.
 */
export function chunkResume(parsed: IParsedResumeData): ResumeChunk[] {
  const chunks: ResumeChunk[] = [];
  let index = 0;

  // 1. Summary chunk
  if (parsed.summary) {
    chunks.push({
      chunkIndex: index++,
      sectionType: "summary",
      chunkText: `Candidate Summary: ${parsed.summary}`,
    });
  }

  // 2. Skills chunk
  if (parsed.skills.length > 0) {
    chunks.push({
      chunkIndex: index++,
      sectionType: "skill",
      chunkText: `Technical & Domain Skills: ${parsed.skills.join(", ")}`,
    });
  }

  // 3. Projects chunks
  parsed.projects.forEach((proj) => {
    chunks.push({
      chunkIndex: index++,
      sectionType: "project",
      chunkText: `Project: ${proj.name}. Description: ${proj.description}. Tech Stack: ${proj.techStack.join(", ")}`,
    });
  });

  // 4. Experience chunks
  parsed.experience.forEach((exp) => {
    chunks.push({
      chunkIndex: index++,
      sectionType: "experience",
      chunkText: `Role: ${exp.role} at ${exp.company} (${exp.duration}). Responsibilities: ${exp.highlights.join(". ")}`,
    });
  });

  return chunks;
}

/**
 * Deterministic pseudo-embedding generator for offline / test environments
 * Creates a normalized 1536-dimensional unit vector from input text.
 */
function createDeterministicMockVector(text: string, dimensions = 1536): number[] {
  const vector: number[] = new Array(dimensions).fill(0);
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }

  for (let i = 0; i < dimensions; i++) {
    // Generate pseudo-random float between -1 and 1
    const val = Math.sin(hash + i) * Math.cos(hash - i);
    vector[i] = Number(val.toFixed(6));
  }

  // Normalize vector to unit length
  const norm = Math.sqrt(vector.reduce((sum, v) => sum + v * v, 0));
  return vector.map((v) => Number((v / (norm || 1)).toFixed(6)));
}

/**
 * Computes vector embeddings for resume chunks.
 */
export async function generateResumeEmbeddings(
  chunks: ResumeChunk[]
): Promise<Array<{ chunk: ResumeChunk; embedding: number[] }>> {
  if (chunks.length === 0) return [];

  const embeddingModel = getEmbeddingModel();

  if (!embeddingModel) {
    // Fallback for local development without API keys
    return chunks.map((chunk) => ({
      chunk,
      embedding: createDeterministicMockVector(chunk.chunkText),
    }));
  }

  try {
    const { embeddings } = await embedMany({
      model: embeddingModel,
      values: chunks.map((c) => c.chunkText),
    });

    return chunks.map((chunk, i) => ({
      chunk,
      embedding: embeddings[i],
    }));
  } catch (error) {
    console.warn("Failed to generate embeddings from AI provider, using mock vectors:", error);
    return chunks.map((chunk) => ({
      chunk,
      embedding: createDeterministicMockVector(chunk.chunkText),
    }));
  }
}
