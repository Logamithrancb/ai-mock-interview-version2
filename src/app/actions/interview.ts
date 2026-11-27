"use server";

import { interviewSetupSchema, type InterviewSetupInput } from "@/lib/schemas/interview";
import { planInterviewQuestions } from "@/lib/ai/question-planner";
import { connectToDatabase } from "@/lib/db/mongoose";
import { Interview, Resume, Transcript, User } from "@/lib/db/models";
import { currentUser } from "@clerk/nextjs/server";

export interface CreateInterviewResult {
  success: boolean;
  interviewId?: string;
  message?: string;
  errors?: Record<string, string[]>;
}

/**
 * Creates and initializes an adaptive mock interview session.
 */
export async function createInterviewSession(
  input: InterviewSetupInput
): Promise<CreateInterviewResult> {
  const validation = interviewSetupSchema.safeParse(input);
  if (!validation.success) {
    return {
      success: false,
      errors: validation.error.flatten().fieldErrors,
    };
  }

  const valid = validation.data;

  try {
    let clerkUser = null;
    try {
      clerkUser = await currentUser();
    } catch {
      clerkUser = null;
    }
    const userId = clerkUser?.id || "dev_user_local";

    let resumeText = "";
    if (process.env.MONGODB_URI) {
      try {
        await connectToDatabase();

        if (valid.resumeId) {
          const resumeDoc = await Resume.findById(valid.resumeId);
          if (resumeDoc) {
            resumeText = resumeDoc.rawText;
          }
        } else {
          // Find latest resume for user
          const latestResume = await Resume.findOne({ userId }).sort({ createdAt: -1 });
          if (latestResume) {
            resumeText = latestResume.rawText;
          }
        }
      } catch (dbErr) {
        console.warn("[MongoDB Atlas Notice]: DB access failed, proceeding with question planner:", dbErr);
      }
    }

    // Plan interview questions agenda
    const questionAgenda = await planInterviewQuestions({
      type: valid.type,
      difficulty: valid.difficulty,
      durationMinutes: valid.durationMinutes,
      targetRole: valid.targetRole,
      jobDescription: valid.jobDescription,
      resumeText,
    });

    let interviewId = "session_" + Date.now();

    if (process.env.MONGODB_URI) {
      try {
        await connectToDatabase();

        const interviewDoc = await Interview.create({
          userId,
          resumeId: valid.resumeId || undefined,
          type: valid.type,
          difficulty: valid.difficulty,
          durationMinutes: valid.durationMinutes,
          status: "in_progress",
          targetRole: valid.targetRole,
          jobDescription: valid.jobDescription || undefined,
          questionAgenda,
          startedAt: new Date(),
        });

        interviewId = interviewDoc._id.toString();

        // Seed the initial turn from the interviewer
        const firstQuestion =
          questionAgenda[0]?.question ||
          `Welcome to your ${valid.type} interview for ${valid.targetRole}. Could you introduce yourself and walk me through your background?`;

        await Transcript.create({
          interviewId,
          role: "interviewer",
          content: firstQuestion,
          timestampSeconds: 0,
        });
      } catch (dbErr) {
        console.warn("[MongoDB Atlas Notice]: Unable to save to Atlas (" + (dbErr instanceof Error ? dbErr.message : String(dbErr)) + "). Running session in local interactive mode.");
      }
    }

    return {
      success: true,
      interviewId,
      message: "Interview session planned and initiated",
    };
  } catch (error) {
    console.error("Error creating interview session:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to create interview session",
    };
  }
}

/**
 * Concludes an interview session and marks it ready for evaluation.
 */
export async function endInterviewSession(interviewId: string) {
  try {
    if (process.env.MONGODB_URI) {
      await connectToDatabase();
      await Interview.findByIdAndUpdate(interviewId, {
        status: "completed",
        completedAt: new Date(),
      });
    }
    return { success: true };
  } catch (error) {
    console.error("Error ending interview session:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to end interview session",
    };
  }
}

/**
 * Fetches user's latest resume or profile data to prefill setup.
 */
export async function getInterviewPrefillData() {
  try {
    let clerkUser = null;
    try {
      clerkUser = await currentUser();
    } catch {
      clerkUser = null;
    }
    const userId = clerkUser?.id || "dev_user_local";

    if (!process.env.MONGODB_URI) {
      return {
        targetRole: "Full-Stack Engineer",
        seniorityLevel: "mid" as const,
        resumes: [],
      };
    }

    await connectToDatabase();

    const [userDoc, userResumes] = await Promise.all([
      User.findOne({ clerkId: userId }),
      Resume.find({ userId }).sort({ createdAt: -1 }).select("_id fileName createdAt"),
    ]);

    return {
      targetRole: userDoc?.targetRole || "Full-Stack Engineer",
      seniorityLevel: (userDoc?.seniorityLevel as "junior" | "mid" | "senior" | "staff") || "mid",
      resumes: userResumes.map((r) => ({
        id: r._id.toString(),
        fileName: r.fileName,
        createdAt: r.createdAt,
      })),
    };
  } catch {
    return {
      targetRole: "Full-Stack Engineer",
      seniorityLevel: "mid" as const,
      resumes: [],
    };
  }
}
