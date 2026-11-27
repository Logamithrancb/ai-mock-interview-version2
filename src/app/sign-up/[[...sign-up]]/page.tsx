import * as React from "react";
import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Loader2, UserCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SignUpPage() {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const hasClerkKey =
    Boolean(publishableKey) &&
    !publishableKey?.includes("sample") &&
    publishableKey?.startsWith("pk_");

  return (
    <div className="flex-1 flex items-center justify-center py-16 px-4">
      <Container size="sm" className="flex flex-col items-center justify-center">
        <div className="w-full max-w-md">
          <div className="text-center mb-8 space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Create your mockyone account
            </h1>
            <p className="text-sm text-muted-foreground">
              Start leveling up your technical and behavioral interview performance
            </p>
          </div>

          <div className="flex justify-center">
            {hasClerkKey ? (
              <Suspense
                fallback={
                  <div className="flex items-center justify-center p-12">
                    <Loader2 className="h-6 w-6 animate-spin text-emerald-400" />
                  </div>
                }
              >
                <SignUp
                  appearance={{
                    elements: {
                      rootBox: "w-full",
                      card: "bg-card/80 backdrop-blur-xl border border-border shadow-xl",
                      headerTitle: "text-foreground",
                      headerSubtitle: "text-muted-foreground",
                      formButtonPrimary:
                        "bg-primary text-primary-foreground hover:bg-primary/90",
                    },
                  }}
                />
              </Suspense>
            ) : (
              /* Local Dev Fast-Pass Card */
              <Card className="w-full border-border/80 shadow-xl bg-card/60 backdrop-blur-xl">
                <CardHeader className="text-center space-y-2 pb-4">
                  <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">Local Development Mode</CardTitle>
                  <CardDescription className="text-xs">
                    Clerk API keys are unset in .env.local. You can continue as a simulated local candidate.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-2">
                  <Link href="/onboarding" className="w-full block">
                    <Button className="w-full gap-2 font-medium">
                      <span>Create Local Candidate Session</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <p className="text-[11px] text-center text-muted-foreground">
                    To enable Google OAuth & live Clerk auth, add your keys to <code className="text-emerald-400">.env.local</code>.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
