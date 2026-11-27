import { describe, it, expect } from "vitest";
import { interviewSetupSchema } from "@/lib/schemas/interview";
import {
  generateDefaultAgenda,
  type PlanInterviewParams,
} from "@/lib/ai/question-planner";
import {
  QUESTION_PLANNER_SYSTEM_PROMPT,
  questionAgendaSchema,
} from "@/lib/ai/prompts/question-planner";
import { INTERVIEWER_SYSTEM_PROMPT } from "@/lib/ai/prompts/interviewer";

describe("Phase 3: Interview Setup & Question Planning", () => {
  it("should validate a valid interview setup configuration", () => {
    const valid = {
      type: "technical" as const,
      difficulty: "senior" as const,
      durationMinutes: 45 as const,
      targetRole: "Senior Distributed Systems Engineer",
      jobDescription: "Seeking distributed systems engineer...",
    };

    const result = interviewSetupSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  it("should reject invalid session durations", () => {
    const invalid = {
      type: "behavioral" as const,
      difficulty: "mid" as const,
      durationMinutes: 60, // Only 15, 30, 45 allowed
      targetRole: "Frontend Engineer",
    };

    const result = interviewSetupSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("should generate a complete 5-question agenda for technical interviews", () => {
    const params: PlanInterviewParams = {
      type: "technical",
      difficulty: "mid",
      durationMinutes: 30,
      targetRole: "Full-Stack Engineer",
    };

    const agenda = generateDefaultAgenda(params);
    expect(agenda).toHaveLength(5);
    expect(agenda[0].category).toBe("intro");
    expect(agenda[4].category).toBe("wrapup");

    const validated = questionAgendaSchema.safeParse({ agenda });
    expect(validated.success).toBe(true);
  });

  it("should generate a STAR-focused 5-question agenda for behavioral interviews", () => {
    const params: PlanInterviewParams = {
      type: "behavioral",
      difficulty: "senior",
      durationMinutes: 45,
      targetRole: "Engineering Manager",
    };

    const agenda = generateDefaultAgenda(params);
    expect(agenda).toHaveLength(5);
    const behavioralQuestions = agenda.filter((q) => q.category === "behavioral");
    expect(behavioralQuestions.length).toBeGreaterThanOrEqual(3);
  });

  it("should enforce anti-injection directives in system prompts", () => {
    expect(QUESTION_PLANNER_SYSTEM_PROMPT).toContain("<candidate_resume_data>");
    expect(QUESTION_PLANNER_SYSTEM_PROMPT).toContain("UNTRUSTED USER DATA");
    expect(INTERVIEWER_SYSTEM_PROMPT).toContain("ask ONE question or follow-up at a time");
  });
});
