import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ITranscript extends Document {
  interviewId: string;
  role: "interviewer" | "candidate" | "system";
  content: string;
  timestampSeconds: number;
  audioDurationMs?: number;
  codeSnippet?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TranscriptSchema = new Schema<ITranscript>(
  {
    interviewId: { type: String, required: true, index: true },
    role: {
      type: String,
      enum: ["interviewer", "candidate", "system"],
      required: true,
    },
    content: { type: String, required: true },
    timestampSeconds: { type: Number, default: 0 },
    audioDurationMs: { type: Number },
    codeSnippet: { type: String },
  },
  {
    timestamps: true,
  }
);

export const Transcript: Model<ITranscript> =
  mongoose.models.Transcript ||
  mongoose.model<ITranscript>("Transcript", TranscriptSchema);
