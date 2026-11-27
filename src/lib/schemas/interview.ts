import { z } from "zod";

export const interviewSetupSchema = z.object({
  type: z.enum(["technical", "behavioral", "system_design", "hr", "mixed"], {
    errorMap: () => ({ message: "Please select a valid interview type" }),
  }),
  difficulty: z.enum(["junior", "mid", "senior", "staff"], {
    errorMap: () => ({ message: "Please select a valid difficulty level" }),
  }),
  durationMinutes: z.union([z.literal(15), z.literal(30), z.literal(45)]).default(30),
  targetRole: z
    .string()
    .min(2, "Target role must be at least 2 characters")
    .max(100, "Target role must be under 100 characters"),
  jobDescription: z.string().max(8000, "Job description is too long").optional(),
  resumeId: z.string().optional(),
});

export type InterviewSetupInput = z.infer<typeof interviewSetupSchema>;
