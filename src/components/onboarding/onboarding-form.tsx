"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { saveProfile } from "@/app/actions/profile";
import { type ProfileInput } from "@/lib/schemas/profile";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Sparkles, Briefcase, Award, Code2, Building2, Plus, X, ArrowRight, Loader2 } from "lucide-react";

const SUGGESTED_ROLES = [
  "Full-Stack Engineer",
  "Frontend Engineer",
  "Backend & Distributed Systems",
  "ML / AI Engineer",
  "DevOps / Cloud Architect",
  "Systems & Infrastructure",
];

const SUGGESTED_TECH = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Go",
  "PostgreSQL",
  "Redis",
  "Docker",
  "AWS",
  "GraphQL",
  "System Design",
];

const SUGGESTED_COMPANIES = ["Google", "Meta", "Amazon", "Stripe", "OpenAI", "Netflix", "Microsoft"];

export function OnboardingForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const [targetRole, setTargetRole] = React.useState("Full-Stack Engineer");
  const [seniorityLevel, setSeniorityLevel] = React.useState<"junior" | "mid" | "senior" | "staff">("mid");
  const [yearsOfExperience, setYearsOfExperience] = React.useState(3);
  const [coreTechStack, setCoreTechStack] = React.useState<string[]>([
    "TypeScript",
    "React",
    "Node.js",
    "PostgreSQL",
  ]);
  const [customTechInput, setCustomTechInput] = React.useState("");
  const [targetCompany, setTargetCompany] = React.useState("Google");

  const handleToggleTech = (tech: string) => {
    if (coreTechStack.includes(tech)) {
      setCoreTechStack(coreTechStack.filter((t) => t !== tech));
    } else {
      if (coreTechStack.length < 20) {
        setCoreTechStack([...coreTechStack, tech]);
      }
    }
  };

  const handleAddCustomTech = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customTechInput.trim();
    if (trimmed && !coreTechStack.includes(trimmed) && coreTechStack.length < 20) {
      setCoreTechStack([...coreTechStack, trimmed]);
      setCustomTechInput("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const payload: ProfileInput = {
      targetRole,
      seniorityLevel,
      yearsOfExperience,
      coreTechStack,
      targetCompany: targetCompany || undefined,
    };

    const res = await saveProfile(payload);
    setIsSubmitting(false);

    if (res.success) {
      router.push("/onboarding/resume");
    } else {
      setErrorMessage(res.message || "Failed to save profile. Please review the form.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-6">
      <Card className="border-border/80 shadow-2xl">
        <CardHeader className="space-y-2 border-b border-border/40 pb-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Sparkles className="h-4 w-4" />
            </div>
            <CardTitle className="text-xl">Step 1 of 2: Candidate Target Profile</CardTitle>
          </div>
          <CardDescription>
            mockyone calibrates its questioning complexity, architectural depth, and evaluation rubrics to your target expectations.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 pt-6">
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium">
              {errorMessage}
            </div>
          )}

          {/* 1. Target Role */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Briefcase className="h-4 w-4 text-emerald-400" />
              <span>Target Role</span>
            </label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. Senior Full-Stack Engineer"
              className="w-full h-11 px-3.5 rounded-xl border border-border bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm text-foreground transition-all"
              required
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {SUGGESTED_ROLES.map((role) => (
                <button
                  type="button"
                  key={role}
                  onClick={() => setTargetRole(role)}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    targetRole === role
                      ? "bg-primary/20 border-primary text-emerald-400 font-medium"
                      : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Seniority Level */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Award className="h-4 w-4 text-teal-400" />
              <span>Target Seniority</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(
                [
                  { id: "junior", label: "Junior", desc: "0-2 yrs" },
                  { id: "mid", label: "Mid-Level", desc: "2-5 yrs" },
                  { id: "senior", label: "Senior", desc: "5-8 yrs" },
                  { id: "staff", label: "Staff / Lead", desc: "8+ yrs" },
                ] as const
              ).map((tier) => (
                <button
                  type="button"
                  key={tier.id}
                  onClick={() => {
                    setSeniorityLevel(tier.id);
                    const defaultYears = { junior: 1, mid: 3, senior: 6, staff: 10 };
                    setYearsOfExperience(defaultYears[tier.id]);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    seniorityLevel === tier.id
                      ? "bg-primary/15 border-primary text-foreground ring-1 ring-primary"
                      : "border-border/60 hover:border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div className="font-semibold text-sm">{tier.label}</div>
                  <div className="text-xs text-muted-foreground">{tier.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Core Tech Stack */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Code2 className="h-4 w-4 text-cyan-400" />
                <span>Core Tech Stack ({coreTechStack.length} selected)</span>
              </label>
            </div>

            {/* Selected badges */}
            <div className="flex flex-wrap gap-1.5 min-h-9 p-2 rounded-xl border border-border/80 bg-background/40">
              {coreTechStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="accent"
                  className="gap-1 px-2.5 py-1 text-xs cursor-pointer hover:bg-destructive/20 hover:text-destructive hover:border-destructive/40 transition-colors"
                  onClick={() => handleToggleTech(tech)}
                >
                  <span>{tech}</span>
                  <X className="h-3 w-3" />
                </Badge>
              ))}
              {coreTechStack.length === 0 && (
                <span className="text-xs text-muted-foreground py-1 px-1">
                  Click suggestions below or type a skill to add...
                </span>
              )}
            </div>

            {/* Quick Suggestions */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {SUGGESTED_TECH.map((tech) => {
                const isSelected = coreTechStack.includes(tech);
                return (
                  <button
                    type="button"
                    key={tech}
                    onClick={() => handleToggleTech(tech)}
                    className={`text-xs px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-cyan-500/15 border-cyan-500/40 text-cyan-400 font-medium"
                        : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground"
                    }`}
                  >
                    {isSelected ? `✓ ${tech}` : `+ ${tech}`}
                  </button>
                );
              })}
            </div>

            {/* Custom skill adder */}
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={customTechInput}
                onChange={(e) => setCustomTechInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddCustomTech(e);
                  }
                }}
                placeholder="Add other skill (e.g. Kubernetes, Kafka, Rust)..."
                className="flex-1 h-9 px-3 rounded-lg border border-border bg-background/50 focus:outline-none focus:ring-1 focus:ring-primary text-xs text-foreground"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddCustomTech}
                disabled={!customTechInput.trim()}
                className="gap-1 h-9 text-xs"
              >
                <Plus className="h-3 w-3" /> Add
              </Button>
            </div>
          </div>

          {/* 4. Target Dream Company */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Building2 className="h-4 w-4 text-emerald-400" />
              <span>Target Company (Optional)</span>
            </label>
            <input
              type="text"
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              placeholder="e.g. Stripe, Google, or Startup"
              className="w-full h-11 px-3.5 rounded-xl border border-border bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm text-foreground transition-all"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {SUGGESTED_COMPANIES.map((company) => (
                <button
                  type="button"
                  key={company}
                  onClick={() => setTargetCompany(company)}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    targetCompany === company
                      ? "bg-primary/20 border-primary text-emerald-400 font-medium"
                      : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  {company}
                </button>
              ))}
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-between border-t border-border/40 pt-6">
          <div className="text-xs text-muted-foreground">
            You can modify these preferences any time from your settings.
          </div>
          <Button type="submit" size="lg" disabled={isSubmitting} className="gap-2">
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Saving Profile...</span>
              </>
            ) : (
              <>
                <span>Continue to Resume Upload</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
