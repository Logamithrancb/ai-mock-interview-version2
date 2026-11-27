import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ISubscription extends Document {
  userId: string;
  plan: "free" | "pro";
  interviewsUsedThisMonth: number;
  razorpayCustomerId?: string;
  razorpaySubscriptionId?: string;
  currentPeriodEnd?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const SubscriptionSchema = new Schema<ISubscription>(
  {
    userId: { type: String, required: true, unique: true, index: true },
    plan: { type: String, enum: ["free", "pro"], default: "free" },
    interviewsUsedThisMonth: { type: Number, default: 0 },
    razorpayCustomerId: { type: String },
    razorpaySubscriptionId: { type: String },
    currentPeriodEnd: { type: Date },
  },
  {
    timestamps: true,
  }
);

export const Subscription: Model<ISubscription> =
  mongoose.models.Subscription ||
  mongoose.model<ISubscription>("Subscription", SubscriptionSchema);
