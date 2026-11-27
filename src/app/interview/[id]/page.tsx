import { connectToDatabase } from "@/lib/db/mongoose";
import { Interview, Transcript } from "@/lib/db/models";
import { LiveInterviewRoom, type MessageTurn } from "@/components/interview/live-interview-room";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Live Mock Interview - mockyone",
  description: "Live 3D AI Interview session with adaptive questioning and real-time streaming.",
};

export default async function InterviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let interview = null;
  let transcripts: MessageTurn[] = [];

  if (process.env.MONGODB_URI) {
    try {
      await connectToDatabase();
      const doc = await Interview.findById(id);
      if (doc) {
        interview = {
          id: doc._id.toString(),
          targetRole: doc.targetRole,
          type: doc.type,
          difficulty: doc.difficulty,
          durationMinutes: doc.durationMinutes,
          questionAgenda: doc.questionAgenda,
        };

        const transcriptDocs = await Transcript.find({ interviewId: id }).sort({ createdAt: 1 });
        transcripts = transcriptDocs.map((t) => ({
          id: t._id.toString(),
          role: t.role as "interviewer" | "candidate",
          content: t.content,
          timestamp: t.timestampSeconds,
        }));
      }
    } catch (e) {
      console.error("Error loading interview from MongoDB Atlas:", e);
    }
  }

  // Fallback for local mock dev when database is offline
  if (!interview) {
    interview = {
      id,
      targetRole: "Full-Stack Engineer",
      type: "technical",
      difficulty: "mid",
      durationMinutes: 30,
      questionAgenda: [
        { id: "q1", category: "intro", question: "Welcome! Tell me about yourself.", difficulty: "mid", order: 1 },
        { id: "q2", category: "technical", question: "How would you design an in-memory LRU Cache with O(1) ops?", difficulty: "mid", order: 2 },
        { id: "q3", category: "technical", question: "How would you handle concurrent writes to prevent race conditions?", difficulty: "mid", order: 3 },
      ],
    };
    transcripts = [
      {
        id: "turn_init",
        role: "interviewer",
        content: `Welcome to your ${interview.type} interview for ${interview.targetRole}. Could you introduce yourself and walk me through your technical background?`,
        timestamp: 0,
      },
    ];
  }

  return (
    <LiveInterviewRoom
      interviewId={interview.id}
      targetRole={interview.targetRole}
      interviewType={interview.type}
      difficulty={interview.difficulty}
      durationMinutes={interview.durationMinutes}
      initialTranscript={transcripts}
      totalQuestions={interview.questionAgenda?.length || 5}
    />
  );
}
