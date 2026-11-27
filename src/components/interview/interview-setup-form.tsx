"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { createInterviewSession } from "@/app/actions/interview";
import { type InterviewSetupInput } from "@/lib/schemas/interview";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import {
  Code2,
  Users,
  Layers,
  Sparkles,
  Clock,
  Briefcase,
  FileText,
  ArrowRight,
  Loader2,
  CheckCircle2,
  FileCheck,
} from "lucide-react";

interface PrefillProps {
  initialRole?: string;
  initialSeniority?: "junior" | "mid" | "senior" | "staff";
  resumes?: Array<{ id: string; fileName: string }>;
}

const INTERVIEW_TYPES = [
  {
    id: "technical",
    title: "Technical Coding",
    desc: "Algorithms, data structures, and edge-case testing.",
    icon: Code2,
    badge: "Monaco Active",
  },
  {
    id: "system_design",
    title: "System Design",
    desc: "High-scale distributed systems, databases, and trade-offs.",
    icon: Layers,
    badge: "Architectural",
  },
  {
    id: "behavioral",
    title: "Behavioral & Leadership",
    desc: "Evaluated strictly against the STAR framework.",
    icon: Users,
    badge: "STAR Method",
  },
  {
    id: "mixed",
    title: "Mixed FAANG Simulation",
    desc: "Comprehensive screen combining technical & behavioral depth.",
    icon: Sparkles,
    badge: "Recommended",
  },
] as const;

const SAMPLE_JDS = [
  {
    title: "Senior Full-Stack (Stripe)",
    jd: "Looking for an engineer to architect high-throughput payment rails with Next.js, TypeScript, and distributed databases. Must have strong experience with idempotency, event-driven architectures, and API design.",
  },
  {
    title: "Distributed Systems (Google L5)",
    jd: "Seeking an L5 engineer experienced with Raft/Paxos consensus, low-latency key-value stores, and distributed caching. Deep understanding of CAP theorem and multi-region replication required.",
  },
];

export function InterviewSetupForm({
  initialRole = "Full-Stack Engineer",
  initialSeniority = "mid",
  resumes = [],
}: PrefillProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const [type, setType] = React.useState<InterviewSetupInput["type"]>("technical");
  const [difficulty, setDifficulty] = React.useState<InterviewSetupInput["difficulty"]>(initialSeniority);
  const [durationMinutes, setDurationMinutes] = React.useState<15 | 30 | 45>(30);
  const [targetRole, setTargetRole] = React.useState(initialRole);
  const [jobDescription, setJobDescription] = React.useState("");
  const [selectedResumeId, setSelectedResumeId] = React.useState<string | undefined>(
    resumes[0]?.id
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const payload: InterviewSetupInput = {
      type,
      difficulty,
      durationMinutes,
      targetRole,
      jobDescription: jobDescription.trim() || undefined,
      resumeId: selectedResumeId,
    };

    const res = await createInterviewSession(payload);
    setIsSubmitting(false);

    if (res.success && res.interviewId) {
      router.push(`/interview/${res.interviewId}`);
    } else {
      setErrorMessage(res.message || "Failed to initiate interview. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto space-y-6">
      <Card className="border-border/80 shadow-2xl">
        <CardHeader className="space-y-1.5 border-b border-border/40 pb-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Sparkles className="h-4 w-4" />
            </div>
            <CardTitle className="text-xl">Configure Your Mock Interview</CardTitle>
          </div>
          <CardDescription>
            Select your interview format, difficulty tier, and optional job description to tailor the question agenda.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-7 pt-6">
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium">
              {errorMessage}
            </div>
          )}

          {/* 1. Interview Type */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-foreground">Interview Format</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INTERVIEW_TYPES.map((t) => {
                const Icon = t.icon;
                const isSelected = type === t.id;
                return (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => setType(t.id)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                      isSelected
                        ? "bg-primary/15 border-primary text-foreground ring-1 ring-primary shadow-sm"
                        : "border-border/60 hover:border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2.5">
                        <Icon className={`h-4 w-4 ${isSelected ? "text-emerald-400" : "text-muted-foreground"}`} />
                        <span className="font-semibold text-sm text-foreground">{t.title}</span>
                      </div>
                      <Badge variant="accent" className="text-[10px] py-0 px-1.5">
                        {t.badge}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{t.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Target Role & Difficulty */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <Briefcase className="h-4 w-4 text-emerald-400" />
                <span>Target Role</span>
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Senior Backend Engineer"
                className="w-full h-10 px-3 rounded-lg border border-border bg-background/50 focus:outline-none focus:ring-1 focus:ring-primary text-sm text-foreground"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <span>Target Seniority</span>
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {(["junior", "mid", "senior", "staff"] as const).map((lvl) => (
                  <button
                    type="button"
                    key={lvl}
                    onClick={() => setDifficulty(lvl)}
                    className={`h-10 rounded-lg border text-xs font-semibold capitalize transition-all cursor-pointer ${
                      difficulty === lvl
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border/60 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Duration */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <Clock className="h-4 w-4 text-cyan-400" />
              <span>Session Duration</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { minutes: 15 as const, title: "15 Minutes", desc: "Express Screen" },
                { minutes: 30 as const, title: "30 Minutes", desc: "Standard Interview" },
                { minutes: 45 as const, title: "45 Minutes", desc: "Deep Architectural" },
              ].map((d) => (
                <button
                  type="button"
                  key={d.minutes}
                  onClick={() => setDurationMinutes(d.minutes)}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    durationMinutes === d.minutes
                      ? "bg-primary/15 border-primary text-foreground ring-1 ring-primary"
                      : "border-border/60 hover:border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div className="font-bold text-sm text-foreground">{d.title}</div>
                  <div className="text-[11px] text-muted-foreground">{d.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Resume Grounding Status */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <FileCheck className="h-4 w-4 text-emerald-400" />
              <span>Resume Vector Grounding</span>
            </label>
            {resumes.length > 0 ? (
              <div className="p-3.5 rounded-xl border border-emerald-500/40 bg-emerald-500/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {resumes.length === 1 ? (
                    <span className="text-xs font-medium text-foreground">
                      Using: {resumes[0].fileName}
                    </span>
                  ) : (
                    <select
                      value={selectedResumeId}
                      onChange={(e) => setSelectedResumeId(e.target.value)}
                      className="bg-transparent text-xs font-medium text-foreground focus:outline-none cursor-pointer"
                    >
                      {resumes.map((r) => (
                        <option key={r.id} value={r.id} className="bg-card text-foreground">
                          {r.fileName}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
                <Badge variant="success">Atlas Vector Search Enabled</Badge>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl border border-border/80 bg-background/50 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  No resume selected. Questions will be calibrated to your target role.
                </span>
                <button
                  type="button"
                  onClick={() => router.push("/onboarding/resume")}
                  className="text-xs text-emerald-400 hover:underline font-medium cursor-pointer"
                >
                  + Upload PDF
                </button>
              </div>
            )}
          </div>

          {/* 5. Target Job Description (Optional) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <FileText className="h-4 w-4 text-teal-400" />
                <span>Job Description (Optional)</span>
              </label>
              <div className="flex gap-2">
                {SAMPLE_JDS.map((sample, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setJobDescription(sample.jd)}
                    className="text-[11px] text-muted-foreground hover:text-emerald-400 underline cursor-pointer"
                  >
                    Paste {sample.title}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the target job description here. The Question Planner will compare it against your experience to target potential skill gaps..."
              className="w-full h-24 p-3 rounded-xl border border-border bg-background/50 focus:outline-none focus:ring-1 focus:ring-primary text-xs text-foreground leading-relaxed resize-none"
            />
          </div>
        </CardContent>

        <CardFooter className="flex justify-between border-t border-border/40 pt-6">
          <div className="text-xs text-muted-foreground">
            The AI generates an adaptive 5-question agenda tailored to this setup.
          </div>
          <Button type="submit" size="lg" disabled={isSubmitting} className="gap-2">
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Planning Session...</span>
              </>
            ) : (
              <>
                <span>Launch Interview Room</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
