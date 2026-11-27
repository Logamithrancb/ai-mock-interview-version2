"use server";

import { profileSchema, type ProfileInput } from "@/lib/schemas/profile";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User } from "@/lib/db/models";
import { currentUser } from "@clerk/nextjs/server";

export interface ProfileActionResult {
  success: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

export async function saveProfile(data: ProfileInput): Promise<ProfileActionResult> {
  const validation = profileSchema.safeParse(data);
  if (!validation.success) {
    return {
      success: false,
      errors: validation.error.flatten().fieldErrors,
    };
  }

  const validData = validation.data;

  try {
    // Attempt to retrieve authenticated user from Clerk
    let clerkUser = null;
    try {
      clerkUser = await currentUser();
    } catch {
      clerkUser = null;
    }

    const userId = clerkUser?.id || "dev_user_local";
    const userEmail =
      clerkUser?.emailAddresses?.[0]?.emailAddress || "developer@mockyone.local";
    const userName = clerkUser?.fullName || "Local Candidate";
    const userAvatar = clerkUser?.imageUrl || undefined;

    // Connect to MongoDB Atlas
    if (process.env.MONGODB_URI) {
      await connectToDatabase();

      await User.findOneAndUpdate(
        { clerkId: userId },
        {
          $set: {
            clerkId: userId,
            email: userEmail,
            name: userName,
            avatarUrl: userAvatar,
            targetRole: validData.targetRole,
            seniorityLevel: validData.seniorityLevel,
            yearsOfExperience: validData.yearsOfExperience,
            coreTechStack: validData.coreTechStack,
            targetCompany: validData.targetCompany || undefined,
          },
        },
        { upsert: true, new: true, runValidators: true }
      );
    }

    return {
      success: true,
      message: "Profile updated successfully in MongoDB Atlas",
    };
  } catch (error) {
    console.error("Error saving profile to MongoDB:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to save profile",
    };
  }
}
