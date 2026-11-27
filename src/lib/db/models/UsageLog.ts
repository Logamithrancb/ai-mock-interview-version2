import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IUsageLog extends Document {
  userId: string;
  interviewId?: string;
  aiModel: string;
  inputTokens: number;
  outputTokens: number;
  latencyMs: number;
  estimatedCostUsd: number;
  timestamp: Date;
}

const UsageLogSchema = new Schema<IUsageLog>(
  {
    userId: { type: String, required: true, index: true },
    interviewId: { type: String, index: true },
    aiModel: { type: String, required: true },
    inputTokens: { type: Number, default: 0 },
    outputTokens: { type: Number, default: 0 },
    latencyMs: { type: Number, default: 0 },
    estimatedCostUsd: { type: Number, default: 0 },
    timestamp: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

export const UsageLog: Model<IUsageLog> =
  mongoose.models.UsageLog ||
  mongoose.model<IUsageLog>("UsageLog", UsageLogSchema);
