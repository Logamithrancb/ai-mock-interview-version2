import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IQuestionAgendaItem {
  id: string;
  category: "technical" | "behavioral" | "system_design" | "intro" | "wrapup";
  question: string;
  targetedSkill?: string;
  difficulty: "junior" | "mid" | "senior" | "staff";
  order: number;
}

export interface IInterview extends Document {
  userId: string;
  resumeId?: string;
  type: "technical" | "behavioral" | "system_design" | "hr" | "mixed";
  difficulty: "junior" | "mid" | "senior" | "staff";
  durationMinutes: number;
  status: "scheduled" | "in_progress" | "completed" | "abandoned";
  targetRole: string;
  jobDescription?: string;
  questionAgenda: IQuestionAgendaItem[];
  startedAt?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const QuestionAgendaItemSchema = new Schema<IQuestionAgendaItem>(
  {
    id: { type: String, required: true },
    category: {
      type: String,
      enum: ["technical", "behavioral", "system_design", "intro", "wrapup"],
      required: true,
    },
    question: { type: String, required: true },
    targetedSkill: { type: String },
    difficulty: {
      type: String,
      enum: ["junior", "mid", "senior", "staff"],
      required: true,
    },
    order: { type: Number, required: true },
  },
  { _id: false }
);

const InterviewSchema = new Schema<IInterview>(
  {
    userId: { type: String, required: true, index: true },
    resumeId: { type: String, index: true },
    type: {
      type: String,
      enum: ["technical", "behavioral", "system_design", "hr", "mixed"],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["junior", "mid", "senior", "staff"],
      default: "mid",
    },
    durationMinutes: { type: Number, default: 30 },
    status: {
      type: String,
      enum: ["scheduled", "in_progress", "completed", "abandoned"],
      default: "scheduled",
      index: true,
    },
    targetRole: { type: String, required: true },
    jobDescription: { type: String },
    questionAgenda: { type: [QuestionAgendaItemSchema], default: [] },
    startedAt: { type: Date },
    completedAt: { type: Date },
  },
  {
    timestamps: true,
  }
);

export const Interview: Model<IInterview> =
  mongoose.models.Interview ||
  mongoose.model<IInterview>("Interview", InterviewSchema);
