import { describe, it, expect } from "vitest";
import {
  User,
  Resume,
  Interview,
  Transcript,
  Report,
  Subscription,
  UsageLog,
} from "@/lib/db/models";

describe("Phase 1 & 2: Mongoose Models & MongoDB Atlas Schemas", () => {
  it("should have all required Mongoose models properly defined", () => {
    expect(User).toBeDefined();
    expect(Resume).toBeDefined();
    expect(Interview).toBeDefined();
    expect(Transcript).toBeDefined();
    expect(Report).toBeDefined();
    expect(Subscription).toBeDefined();
    expect(UsageLog).toBeDefined();
  });

  it("should validate User schema requirements", async () => {
    const userDoc = new User({
      clerkId: "user_test_123",
      email: "test@mockyone.com",
      targetRole: "Staff Distributed Systems Engineer",
      seniorityLevel: "staff",
      coreTechStack: ["TypeScript", "Go", "MongoDB"],
    });

    await expect(userDoc.validate()).resolves.toBeUndefined();
    expect(userDoc.clerkId).toBe("user_test_123");
    expect(userDoc.seniorityLevel).toBe("staff");
  });

  it("should enforce valid seniority enum on User model", async () => {
    const invalidUser = new User({
      clerkId: "user_test_456",
      email: "invalid@example.com",
      seniorityLevel: "chief_wizard", // not in enum
    });

    await expect(invalidUser.validate()).rejects.toThrow();
  });

  it("should properly structure Resume embedded vector chunks for Atlas Search", async () => {
    const sampleVector = new Array(1536).fill(0.025);
    const resumeDoc = new Resume({
      userId: "user_test_123",
      fileName: "resume.pdf",
      fileSize: 1024,
      rawText: "Sample text content",
      parsedData: {
        skills: ["TypeScript", "MongoDB Atlas"],
        projects: [],
        experience: [],
        education: [],
      },
      chunks: [
        {
          chunkIndex: 0,
          chunkText: "Skills chunk",
          sectionType: "skill",
          embedding: sampleVector,
        },
      ],
    });

    await expect(resumeDoc.validate()).resolves.toBeUndefined();
    expect(resumeDoc.chunks[0].embedding).toHaveLength(1536);
  });
});
