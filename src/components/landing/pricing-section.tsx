"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Check, Sparkles, ArrowRight } from "lucide-react";

export function PricingSection() {
  const [billingCycle, setBillingCycle] = React.useState<"monthly" | "annual">("annual");

  return (
    <section id="pricing" className="py-24 border-t border-border/40 bg-card/20 relative">
      <Container size="lg">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-12">
          <Badge variant="outline">Transparent Monetization</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Invest in Your Career Trajectory
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Start for free to test your readiness. Upgrade to Pro for unlimited live sessions and client-side posture diagnostics.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-background border border-border/80 mt-4">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-primary text-primary-foreground shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                billingCycle === "annual"
                  ? "bg-primary text-primary-foreground shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] bg-emerald-950 text-emerald-300 font-bold px-1.5 py-0.2 rounded">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Tier */}
          <Card className="border-border/80 bg-card/50 backdrop-blur-xl flex flex-col justify-between">
            <CardHeader className="space-y-2">
              <Badge variant="outline" className="w-fit">
                Free Tier
              </Badge>
              <CardTitle className="text-2xl">Starter</CardTitle>
              <CardDescription>
                Essential mock interview practice for students and active job seekers.
              </CardDescription>
              <div className="pt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-foreground">$0</span>
                <span className="text-xs text-muted-foreground">/ month</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 pt-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Included Features
              </div>
              {[
                "2 complete AI mock interviews / month",
                "Technical & Behavioral interview modes",
                "Resume PDF parsing & vector search",
                "Text & Web Speech voice loop mode",
                "Standard diagnostic report with scorecards",
                "Community Discord support",
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-foreground/90">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </CardContent>

            <CardFooter className="pt-6 border-t border-border/40">
              <Link href="/onboarding" className="w-full">
                <Button variant="outline" className="w-full">
                  Get Started Free
                </Button>
              </Link>
            </CardFooter>
          </Card>

          {/* Pro Tier (Featured) */}
          <Card className="border-emerald-500/50 bg-card/80 backdrop-blur-xl ring-1 ring-emerald-500/50 shadow-2xl shadow-emerald-500/10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-l from-emerald-500 to-teal-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-md">
              MOST POPULAR
            </div>

            <CardHeader className="space-y-2">
              <Badge variant="accent" className="w-fit">
                Full Access
              </Badge>
              <CardTitle className="text-2xl flex items-center gap-2">
                <span>Pro Engineer</span>
                <Sparkles className="h-4 w-4 text-emerald-400" />
              </CardTitle>
              <CardDescription>
                Comprehensive interview acceleration for candidates targeting FAANG & Tier-1 roles.
              </CardDescription>
              <div className="pt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-foreground">
                  {billingCycle === "annual" ? "$15" : "$19"}
                </span>
                <span className="text-xs text-muted-foreground">
                  / month {billingCycle === "annual" ? "(billed annually)" : ""}
                </span>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 pt-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Everything in Starter, plus:
              </div>
              {[
                "Unlimited AI mock interviews",
                "Interactive Monaco code sandboxes with execution",
                "Client-side MediaPipe eye contact & posture analysis",
                "Downloadable PDF diagnostic reports",
                "Tailored 7-Day practice curriculum from Coach Agent",
                "Direct job description comparison & question planning",
                "Priority model latency via Gemini 1.5 Pro & Claude Sonnet",
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-foreground/90 font-medium">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </CardContent>

            <CardFooter className="pt-6 border-t border-border/40">
              <Link href="/onboarding" className="w-full">
                <Button className="w-full gap-2 shadow-lg shadow-emerald-500/20 font-semibold">
                  <span>Upgrade to Pro</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardFooter>
          </Card>
        </div>
      </Container>
    </section>
  );
}
