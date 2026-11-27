import { describe, it, expect } from "vitest";
import { profileSchema } from "@/lib/schemas/profile";

describe("Phase 1: Profile & Onboarding Schema", () => {
  it("should validate a complete and valid profile input", () => {
    const input = {
      targetRole: "Staff Software Engineer",
      seniorityLevel: "staff" as const,
      yearsOfExperience: 8,
      coreTechStack: ["TypeScript", "Next.js", "Go", "PostgreSQL"],
      targetCompany: "Google",
    };

    const result = profileSchema.safeParse(input);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.targetRole).toBe("Staff Software Engineer");
      expect(result.data.coreTechStack).toHaveLength(4);
    }
  });

  it("should reject invalid seniority levels", () => {
    const input = {
      targetRole: "Full-Stack Engineer",
      seniorityLevel: "lead_architect", // invalid enum
      yearsOfExperience: 5,
      coreTechStack: ["React"],
    };

    const result = profileSchema.safeParse(input);
    expect(result.success).toBe(false);
  });

  it("should reject empty tech stacks", () => {
    const input = {
      targetRole: "Backend Engineer",
      seniorityLevel: "mid" as const,
      yearsOfExperience: 3,
      coreTechStack: [],
    };

    const result = profileSchema.safeParse(input);
    expect(result.success).toBe(false);
  });
});
