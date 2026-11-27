import { generateObject } from "ai";
import { getChatModel } from "@/lib/ai/providers";
import {
  questionAgendaSchema,
  QUESTION_PLANNER_SYSTEM_PROMPT,
} from "@/lib/ai/prompts/question-planner";
import { type IQuestionAgendaItem } from "@/lib/db/models";

export interface PlanInterviewParams {
  type: "technical" | "behavioral" | "system_design" | "hr" | "mixed";
  difficulty: "junior" | "mid" | "senior" | "staff";
  durationMinutes: number;
  targetRole: string;
  jobDescription?: string;
  resumeText?: string;
}

/**
 * Deterministic fallback agenda generator for offline / test environments
 */
export function generateDefaultAgenda(params: PlanInterviewParams): IQuestionAgendaItem[] {
  const { type, difficulty, targetRole } = params;

  if (type === "behavioral") {
    return [
      {
        id: "q1",
        category: "intro",
        question: `Tell me about yourself and what inspired your focus on ${targetRole}.`,
        difficulty,
        order: 1,
      },
      {
        id: "q2",
        category: "behavioral",
        question: "Describe a situation where a project deadline was at risk. What specific actions did you take to deliver?",
        targetedSkill: "Time Management & Prioritization",
        difficulty,
        order: 2,
      },
      {
        id: "q3",
        category: "behavioral",
        question: "Tell me about a disagreement you had with a senior teammate or product manager regarding technical direction. How was it resolved?",
        targetedSkill: "Conflict Resolution & Communication",
        difficulty,
        order: 3,
      },
      {
        id: "q4",
        category: "behavioral",
        question: "Tell me about a time you made a technical mistake in production. How did you diagnose, mitigate, and post-mortem it?",
        targetedSkill: "Accountability & Post-Mortem Culture",
        difficulty,
        order: 4,
      },
      {
        id: "q5",
        category: "wrapup",
        question: "Looking back at your recent projects, what is one architectural decision you would make differently today?",
        targetedSkill: "Self-Reflection & Growth",
        difficulty,
        order: 5,
      },
    ];
  }

  if (type === "system_design") {
    return [
      {
        id: "q1",
        category: "intro",
        question: `Welcome. Today we'll do a system design session for a ${targetRole}. Let's design a high-throughput URL shortening service like Bitly or a notification service. Which would you prefer to explore?`,
        difficulty,
        order: 1,
      },
      {
        id: "q2",
        category: "system_design",
        question: "Let's define the functional and non-functional requirements. What scale, read/write ratio, and latency SLOs should we design for?",
        targetedSkill: "Requirement Scoping & Capacity Estimation",
        difficulty,
        order: 2,
      },
      {
        id: "q3",
        category: "system_design",
        question: "Walk me through the high-level architecture: API gateway, load balancers, caching layer, and data storage strategy.",
        targetedSkill: "High-Level Architecture & DB Selection",
        difficulty,
        order: 3,
      },
      {
        id: "q4",
        category: "system_design",
        question: "How do we handle database replication, failover, and partition tolerance during sudden 10x traffic spikes?",
        targetedSkill: "Resilience & Partition Tolerance",
        difficulty,
        order: 4,
      },
      {
        id: "q5",
        category: "wrapup",
        question: "What are the primary single points of failure in your design, and how would you monitor latency bottlenecks in production?",
        targetedSkill: "Observability & Bottleneck Analysis",
        difficulty,
        order: 5,
      },
    ];
  }

  // Default Technical / Mixed
  return [
    {
      id: "q1",
      category: "intro",
      question: `Hi, thank you for joining today's session. To start off, walk me through an overview of your technical background as a ${targetRole}.`,
      difficulty,
      order: 1,
    },
    {
      id: "q2",
      category: "technical",
      question: "Could you walk through how you would design an in-memory LRU Cache with O(1) get and put operations? What data structures would you select?",
      targetedSkill: "Data Structures & Algorithmic Complexity",
      difficulty,
      order: 2,
    },
    {
      id: "q3",
      category: "technical",
      question: "How would you ensure thread-safety or handle race conditions if multiple workers accessed that cache concurrently?",
      targetedSkill: "Concurrency & Synchronization",
      difficulty,
      order: 3,
    },
    {
      id: "q4",
      category: "technical",
      question: "In distributed microservices, how do you handle asynchronous communication and guarantee at-least-once message delivery?",
      targetedSkill: "Distributed Messaging & Idempotency",
      difficulty,
      order: 4,
    },
    {
      id: "q5",
      category: "wrapup",
      question: "Great discussion. Do you have any questions for me about the role, or anything you'd like to elaborate on from our session?",
      difficulty,
      order: 5,
    },
  ];
}

/**
 * Plans an adaptive 5-question interview agenda tailored to resume & target JD
 */
export async function planInterviewQuestions(
  params: PlanInterviewParams
): Promise<IQuestionAgendaItem[]> {
  const model = getChatModel();

  if (!model) {
    return generateDefaultAgenda(params);
  }

  try {
    const prompt = `
Generate a structured 5-question interview agenda for:
Target Role: ${params.targetRole}
Interview Type: ${params.type}
Seniority Tier: ${params.difficulty}
Duration: ${params.durationMinutes} minutes

<candidate_resume_data>
${params.resumeText ? params.resumeText.slice(0, 4000) : "No resume provided. Target role baseline only."}
</candidate_resume_data>

<job_description_data>
${params.jobDescription ? params.jobDescription.slice(0, 4000) : "Standard Tier-1 industry job expectations."}
</job_description_data>
`;

    const result = await generateObject({
      model,
      system: QUESTION_PLANNER_SYSTEM_PROMPT,
      prompt,
      schema: questionAgendaSchema,
    });

    return result.object.agenda.map((item, index) => ({
      id: item.id || `q${index + 1}`,
      category: item.category,
      question: item.question,
      targetedSkill: item.targetedSkill,
      difficulty: item.difficulty,
      order: index + 1,
    }));
  } catch (error) {
    console.warn("AI Question Planner failed or timed out, using default agenda:", error);
    return generateDefaultAgenda(params);
  }
}
