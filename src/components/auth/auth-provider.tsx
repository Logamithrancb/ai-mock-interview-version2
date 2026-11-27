import * as React from "react";
import { ClerkProvider } from "@clerk/nextjs";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const hasClerkKey =
    Boolean(publishableKey) &&
    !publishableKey?.includes("sample") &&
    publishableKey?.startsWith("pk_");

  if (!hasClerkKey) {
    // When Clerk keys are not yet configured in local environment,
    // render children directly so local development is frictionless.
    return <>{children}</>;
  }

  return <ClerkProvider publishableKey={publishableKey}>{children}</ClerkProvider>;
}
