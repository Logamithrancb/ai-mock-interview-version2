import { z } from "zod";

export const profileSchema = z.object({
  targetRole: z
    .string()
    .min(2, "Target role must be at least 2 characters")
    .max(100, "Target role must be under 100 characters"),
  seniorityLevel: z.enum(["junior", "mid", "senior", "staff"], {
    errorMap: () => ({ message: "Please select a valid seniority level" }),
  }),
  yearsOfExperience: z
    .number()
    .min(0, "Years of experience cannot be negative")
    .max(50, "Years of experience must be realistic")
    .default(2),
  coreTechStack: z
    .array(z.string().min(1))
    .min(1, "Please select or add at least one tech stack skill")
    .max(20, "Maximum 20 tech skills allowed"),
  targetCompany: z
    .string()
    .max(100, "Company name must be under 100 characters")
    .optional(),
});

export type ProfileInput = z.infer<typeof profileSchema>;
