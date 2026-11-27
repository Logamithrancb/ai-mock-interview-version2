import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IDimensionScores {
  communication: number; // 0-100
  technicalAccuracy: number; // 0-100
  depth: number; // 0-100
  starAdherence?: number; // 0-100
  confidence: number; // 0-100
  fillerWordsCount: number;
  paceWpm: number;
}

export interface IQuestionFeedbackItem {
  questionNumber: number;
  questionText: string;
  candidateAnswer: string;
  critique: string;
  improvedSampleAnswer: string;
  score: number;
}

export interface IDayPlan {
  day: number;
  title: string;
  focusArea: string;
  tasks: string[];
  referenceLinks?: string[];
}

export interface IReport extends Document {
  interviewId: string;
  userId: string;
  overallScore: number;
  dimensionScores: IDimensionScores;
  topStrengths: string[];
  topImprovements: string[];
  perQuestionFeedback: IQuestionFeedbackItem[];
  practicePlan: IDayPlan[];
  createdAt: Date;
  updatedAt: Date;
}

const ReportSchema = new Schema<IReport>(
  {
    interviewId: { type: String, required: true, unique: true, index: true },
    userId: { type: String, required: true, index: true },
    overallScore: { type: Number, required: true, min: 0, max: 100 },
    dimensionScores: {
      communication: { type: Number, required: true },
      technicalAccuracy: { type: Number, required: true },
      depth: { type: Number, required: true },
      starAdherence: { type: Number },
      confidence: { type: Number, required: true },
      fillerWordsCount: { type: Number, default: 0 },
      paceWpm: { type: Number, default: 130 },
    },
    topStrengths: { type: [String], default: [] },
    topImprovements: { type: [String], default: [] },
    perQuestionFeedback: [
      {
        questionNumber: { type: Number, required: true },
        questionText: { type: String, required: true },
        candidateAnswer: { type: String, required: true },
        critique: { type: String, required: true },
        improvedSampleAnswer: { type: String, required: true },
        score: { type: Number, required: true },
      },
    ],
    practicePlan: [
      {
        day: { type: Number, required: true },
        title: { type: String, required: true },
        focusArea: { type: String, required: true },
        tasks: { type: [String], default: [] },
        referenceLinks: { type: [String], default: [] },
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const Report: Model<IReport> =
  mongoose.models.Report || mongoose.model<IReport>("Report", ReportSchema);
