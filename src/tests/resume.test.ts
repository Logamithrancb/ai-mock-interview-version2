import { describe, it, expect } from "vitest";
import {
  parseResumeHeuristically,
  parsedResumeSchema,
} from "@/lib/ai/resume-extractor";
import { chunkResume, generateResumeEmbeddings } from "@/lib/ai/embeddings";

describe("Phase 1: Resume Extraction & Vector Chunking", () => {
  const sampleResumeText = `
    Jane Doe
    Email: jane.doe@example.com
    Phone: (555) 123-4567
    Summary: Experienced full-stack engineer specializing in cloud-native microservices and distributed databases.
    Technical Skills: TypeScript, React, Next.js, Node.js, Go, PostgreSQL, Docker, AWS, GraphQL
    Experience: Senior Software Engineer at TechCorp (2022-Present). Architected low-latency streaming pipeline.
    Projects: Distributed Cache in Go. Scalable key-value store using Raft consensus.
  `;

  it("should heuristically parse raw text and extract contact and technical skills", () => {
    const parsed = parseResumeHeuristically(sampleResumeText);
    expect(parsed.email).toBe("jane.doe@example.com");
    expect(parsed.skills).toContain("TypeScript");
    expect(parsed.skills).toContain("Go");
    expect(parsed.skills).toContain("PostgreSQL");

    const validation = parsedResumeSchema.safeParse(parsed);
    expect(validation.success).toBe(true);
  });

  it("should chunk parsed resume into logical semantic sections", () => {
    const parsed = parseResumeHeuristically(sampleResumeText);
    const chunks = chunkResume(parsed);

    expect(chunks.length).toBeGreaterThan(0);
    const types = chunks.map((c) => c.sectionType);
    expect(types).toContain("summary");
    expect(types).toContain("skill");
  });

  it("should generate 1536-dimensional normalized vector embeddings", async () => {
    const parsed = parseResumeHeuristically(sampleResumeText);
    const chunks = chunkResume(parsed);
    const embedded = await generateResumeEmbeddings(chunks);

    expect(embedded.length).toBe(chunks.length);
    embedded.forEach(({ embedding }) => {
      expect(embedding).toHaveLength(1536);
      // Verify unit length normalization: sum of squares ≈ 1.0
      const norm = Math.sqrt(embedding.reduce((sum, v) => sum + v * v, 0));
      expect(norm).toBeCloseTo(1.0, 1);
    });
  });
});
