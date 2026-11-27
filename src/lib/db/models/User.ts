import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IUser extends Document {
  clerkId: string;
  email: string;
  name?: string;
  avatarUrl?: string;
  targetRole?: string;
  seniorityLevel: "junior" | "mid" | "senior" | "staff";
  yearsOfExperience: number;
  coreTechStack: string[];
  targetCompany?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    clerkId: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    name: { type: String, trim: true },
    avatarUrl: { type: String },
    targetRole: { type: String, default: "Full-Stack Engineer" },
    seniorityLevel: {
      type: String,
      enum: ["junior", "mid", "senior", "staff"],
      default: "mid",
    },
    yearsOfExperience: { type: Number, default: 2, min: 0 },
    coreTechStack: { type: [String], default: [] },
    targetCompany: { type: String, trim: true },
  },
  {
    timestamps: true,
  }
);

export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
