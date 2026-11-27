import { streamText } from "ai";
import { getChatModel } from "@/lib/ai/providers";
import { INTERVIEWER_SYSTEM_PROMPT } from "@/lib/ai/prompts/interviewer";
import { connectToDatabase } from "@/lib/db/mongoose";
import { Interview, Transcript } from "@/lib/db/models";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: interviewId } = await params;

  try {
    const body = await req.json();
    const { message, codeSnippet } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Candidate message is required" }, { status: 400 });
    }

    let interviewDoc = null;
    let transcripts: Array<{ role: string; content: string }> = [];

    if (process.env.MONGODB_URI) {
      try {
        await connectToDatabase();
        interviewDoc = await Interview.findById(interviewId);

        // Fetch historical transcripts
        const history = await Transcript.find({ interviewId }).sort({ createdAt: 1 }).limit(30);
        transcripts = history.map((t) => ({
          role: t.role === "interviewer" ? "assistant" : "user",
          content: t.content,
        }));

        // Save candidate's turn
        await Transcript.create({
          interviewId,
          role: "candidate",
          content: message,
          codeSnippet: codeSnippet || undefined,
          timestampSeconds: Math.floor(Date.now() / 1000),
        });
      } catch (dbErr) {
        console.warn("[MongoDB Atlas Chat Notice]: Running without database persistence:", dbErr);
      }
    }

    const model = getChatModel();

    // Contextual system prompt
    const agendaText = interviewDoc?.questionAgenda
      ? interviewDoc.questionAgenda
          .map((q, i) => `${i + 1}. [${q.category.toUpperCase()}] ${q.question}`)
          .join("\n")
      : "Standard technical interview questions.";

    const systemPrompt = `
${INTERVIEWER_SYSTEM_PROMPT}

SESSION CONTEXT:
Target Role: ${interviewDoc?.targetRole || "Software Engineer"}
Interview Type: ${interviewDoc?.type || "Technical"}
Seniority Tier: ${interviewDoc?.difficulty || "Mid-Level"}

PLANNED 5-QUESTION AGENDA:
${agendaText}

CURRENT INSTRUCTION:
Review the candidate's last response.
If the candidate's answer was incomplete, shallow, or lacked trade-offs / STAR results, ask a concise follow-up to press them deeper.
If their answer was solid and complete, briefly validate it and proceed to the next question in the planned agenda.
Keep your response concise and speaking-friendly (2 to 4 sentences maximum).
`;

    // Messages array
    const messages = [
      ...transcripts.map((t) => ({
        role: t.role as "assistant" | "user",
        content: t.content,
      })),
      {
        role: "user" as const,
        content: codeSnippet
          ? `${message}\n\n[Candidate Code Submission]:\n${codeSnippet}`
          : message,
      },
    ];

    if (!model) {
      // Deterministic streaming fallback when offline or no API key is provided
      const fallbackReply =
        "Thank you for sharing that breakdown. That aligns well with standard architectural trade-offs. Moving forward to our next question: could you discuss how you would measure and monitor latency bottlenecks in that setup under 10x traffic?";

      if (process.env.MONGODB_URI) {
        await Transcript.create({
          interviewId,
          role: "interviewer",
          content: fallbackReply,
          timestampSeconds: Math.floor(Date.now() / 1000),
        });
      }

      // Return simulated plain text stream
      return new Response(fallbackReply, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    const result = streamText({
      model,
      system: systemPrompt,
      messages,
      onFinish: async ({ text }) => {
        if (process.env.MONGODB_URI && text) {
          try {
            await connectToDatabase();
            await Transcript.create({
              interviewId,
              role: "interviewer",
              content: text,
              timestampSeconds: Math.floor(Date.now() / 1000),
            });
          } catch (e) {
            console.error("Failed to persist AI transcript turn:", e);
          }
        }
      },
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Interview streaming error:", error);
    return NextResponse.json(
      { error: "Internal interview server error" },
      { status: 500 }
    );
  }
}
