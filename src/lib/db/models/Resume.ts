import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IResumeChunk {
  chunkIndex: number;
  chunkText: string;
  sectionType: "summary" | "skill" | "project" | "experience";
  embedding: number[]; // 1536-dimensional vector for Atlas Vector Search
}

export interface IParsedResumeData {
  candidateName?: string;
  email?: string;
  phone?: string;
  summary?: string;
  skills: string[];
  projects: Array<{
    name: string;
    description: string;
    techStack: string[];
  }>;
  experience: Array<{
    company: string;
    role: string;
    duration: string;
    highlights: string[];
  }>;
  education: Array<{
    institution: string;
    degree: string;
    year?: string;
  }>;
}

export interface IResume extends Document {
  userId: string;
  fileName: string;
  fileSize: number;
  rawText: string;
  parsedData: IParsedResumeData;
  chunks: IResumeChunk[];
  createdAt: Date;
  updatedAt: Date;
}

const ResumeChunkSchema = new Schema<IResumeChunk>(
  {
    chunkIndex: { type: Number, required: true },
    chunkText: { type: String, required: true },
    sectionType: {
      type: String,
      enum: ["summary", "skill", "project", "experience"],
      required: true,
    },
    embedding: { type: [Number], required: true },
  },
  { _id: false }
);

const ResumeSchema = new Schema<IResume>(
  {
    userId: { type: String, required: true, index: true },
    fileName: { type: String, required: true },
    fileSize: { type: Number, required: true },
    rawText: { type: String, required: true },
    parsedData: {
      candidateName: { type: String },
      email: { type: String },
      phone: { type: String },
      summary: { type: String },
      skills: { type: [String], default: [] },
      projects: [
        {
          name: { type: String, required: true },
          description: { type: String, required: true },
          techStack: { type: [String], default: [] },
        },
      ],
      experience: [
        {
          company: { type: String, required: true },
          role: { type: String, required: true },
          duration: { type: String, required: true },
          highlights: { type: [String], default: [] },
        },
      ],
      education: [
        {
          institution: { type: String, required: true },
          degree: { type: String, required: true },
          year: { type: String },
        },
      ],
    },
    chunks: { type: [ResumeChunkSchema], default: [] },
  },
  {
    timestamps: true,
  }
);

export const Resume: Model<IResume> =
  mongoose.models.Resume || mongoose.model<IResume>("Resume", ResumeSchema);
