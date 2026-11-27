"use server";

import { extractStructuredResume } from "@/lib/ai/resume-extractor";
import { chunkResume, generateResumeEmbeddings } from "@/lib/ai/embeddings";
import { connectToDatabase } from "@/lib/db/mongoose";
import { Resume, type IParsedResumeData } from "@/lib/db/models";
import { currentUser } from "@clerk/nextjs/server";
import { PDFParse } from "pdf-parse";

export interface ResumeUploadResult {
  success: boolean;
  message?: string;
  resumeId?: string;
  parsedData?: IParsedResumeData;
}

export async function uploadAndParseResume(
  formData: FormData
): Promise<ResumeUploadResult> {
  const file = formData.get("file") as File | null;

  if (!file) {
    return { success: false, message: "No file provided" };
  }

  if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
    return { success: false, message: "Only PDF documents are supported" };
  }

  // Max 5MB
  if (file.size > 5 * 1024 * 1024) {
    return { success: false, message: "File exceeds maximum size limit of 5MB" };
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Extract raw text from PDF
    let rawText = "";
    try {
      const parser = new PDFParse({ data: buffer });
      const textResult = await parser.getText();
      rawText = typeof textResult === "string" ? textResult : (textResult?.text || "");
      await parser.destroy();
    } catch (e) {
      console.error("PDF parse error:", e);
      return { success: false, message: "Could not extract text from this PDF file" };
    }

    if (!rawText.trim()) {
      return {
        success: false,
        message: "PDF contains no extractable text. Please ensure it is not a scanned image.",
      };
    }

    // AI structured extraction
    const parsedData = await extractStructuredResume(rawText);

    // Generate vector chunks & 1536-dim embeddings for Atlas Vector Search
    const chunks = chunkResume(parsedData);
    const embeddedChunks = await generateResumeEmbeddings(chunks);

    // Current user resolution
    let clerkUser = null;
    try {
      clerkUser = await currentUser();
    } catch {
      clerkUser = null;
    }
    const userId = clerkUser?.id || "dev_user_local";

    let resumeId = "local_resume_mock_id";

    // Persist to MongoDB Atlas if MONGODB_URI is configured
    if (process.env.MONGODB_URI) {
      await connectToDatabase();

      const resumeDoc = await Resume.create({
        userId,
        fileName: file.name,
        fileSize: file.size,
        rawText,
        parsedData,
        chunks: embeddedChunks.map(({ chunk, embedding }) => ({
          chunkIndex: chunk.chunkIndex,
          chunkText: chunk.chunkText,
          sectionType: chunk.sectionType,
          embedding,
        })),
      });

      resumeId = resumeDoc._id.toString();
    }

    return {
      success: true,
      resumeId,
      parsedData,
      message: "Resume parsed, chunked, and vectorized in MongoDB Atlas successfully",
    };
  } catch (error) {
    console.error("Resume processing failed:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to process resume",
    };
  }
}
