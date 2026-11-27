"use client";

import * as React from "react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FileUp, Mic, Award, CheckCircle2, Terminal } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Upload Resume & Job Description",
    tagline: "Semantic Skill Gap Analysis",
    description:
      "Upload your PDF resume and optionally paste a target job description. The Question Planner chunks and vectorizes your experience in MongoDB Atlas Vector Search to identify exact architectural overlaps and weak spots.",
    icon: FileUp,
    accent: "emerald",
    preview: {
      type: "resume",
      title: "Extracted Target Profiles",
      highlights: ["TypeScript & Distributed Systems", "Raft Consensus Key-Value Store", "Low-Latency Event Streaming"],
    },
  },
  {
    step: "02",
    title: "Live 3D Voice & Code Interview",
    tagline: "Real-Time Adaptive Dialogue",
    description:
      "Engage in a live audio interview with our 3D avatar that speaks, listens, and reacts to your answers. Code live in Monaco Editor for algorithmic rounds while the AI evaluates edge cases and complexity.",
    icon: Mic,
    accent: "teal",
    preview: {
      type: "interview",
      title: "Active State: Interviewer Probing",
      highlights: ["Avatar: Speaking (Amplitude Synced)", "Monaco Editor: TypeScript Sandbox Active", "Interruption Support Enabled"],
    },
  },
  {
    step: "03",
    title: "Diagnostic Report & 7-Day Plan",
    tagline: "Actionable Post-Session Growth",
    description:
      "Within seconds of completing your session, our Evaluator and Coach agents score your response depth, STAR compliance, communication clarity, and filler words, generating a daily personalized curriculum.",
    icon: Award,
    accent: "cyan",
    preview: {
      type: "report",
      title: "Diagnostic Scorecard",
      highlights: ["Overall Readiness: 88 / 100", "Communication Clarity: 92%", "Day 1-7 Targeted Drills Ready"],
    },
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = React.useState(0);

  return (
    <section id="how-it-works" className="py-24 border-t border-border/40 bg-card/20 relative">
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <Badge variant="outline">Interactive Walkthrough</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            How mockyone Works
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            A battle-tested 3-stage pipeline designed to simulate the rigorous atmosphere of Tier-1 engineering interviews.
          </p>
        </div>

        {/* Step Selector Pills */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {STEPS.map((s, index) => {
            const Icon = s.icon;
            const isActive = activeStep === index;
            return (
              <button
                type="button"
                key={s.step}
                onClick={() => setActiveStep(index)}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-card border-primary/50 ring-1 ring-primary shadow-lg shadow-emerald-500/10"
                    : "bg-background/40 border-border/60 hover:border-border hover:bg-card/60 text-muted-foreground"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded-md ${
                    isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}>
                    STEP {s.step}
                  </span>
                  <Icon className={`h-5 w-5 ${isActive ? "text-emerald-400" : "text-muted-foreground"}`} />
                </div>
                <h3 className={`font-semibold text-base mb-1 ${isActive ? "text-foreground" : "text-foreground/80"}`}>
                  {s.title}
                </h3>
                <p className="text-xs text-muted-foreground">{s.tagline}</p>
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase Card */}
        <Card className="border-border/80 shadow-2xl bg-card/80 backdrop-blur-xl overflow-hidden">
          <CardContent className="p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2">
                  <Badge variant="accent">Phase {STEPS[activeStep].step}</Badge>
                  <span className="text-xs text-muted-foreground font-mono">{STEPS[activeStep].tagline}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                  {STEPS[activeStep].title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {STEPS[activeStep].description}
                </p>

                <div className="space-y-2.5 pt-2">
                  {STEPS[activeStep].preview.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-foreground/90">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Visual Simulation */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-border/80 bg-background/80 p-6 space-y-4 shadow-inner">
                  <div className="flex items-center justify-between border-b border-border/40 pb-3">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-4 w-4 text-emerald-400" />
                      <span className="text-xs font-mono font-medium text-foreground">
                        {STEPS[activeStep].preview.title}
                      </span>
                    </div>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    {activeStep === 0 && (
                      <div className="space-y-2 text-muted-foreground">
                        <div className="text-emerald-400">&gt; pdf_parse(candidate_resume.pdf) [OK]</div>
                        <div className="text-cyan-400">&gt; atlas_vector_search.embed(chunks=4) [1536 dim OK]</div>
                        <div className="p-3 rounded-lg bg-card border border-border/60 text-[11px] text-foreground/80 space-y-1">
                          <div>Identified Strengths: Distributed Systems, Go, Atlas</div>
                          <div className="text-amber-400">Target Skill Probe: Eventual Consistency & Quorums</div>
                        </div>
                      </div>
                    )}

                    {activeStep === 1 && (
                      <div className="space-y-2 text-muted-foreground">
                        <div className="text-emerald-400">&gt; audio_stream.state = SPEAKING</div>
                        <div className="text-cyan-400">&gt; monaco_editor.language = &quot;typescript&quot;</div>
                        <div className="p-3 rounded-lg bg-card border border-border/60 text-[11px] text-foreground/80">
                          &quot;Can you explain how you handled split-brain scenarios in your distributed cache project?&quot;
                        </div>
                      </div>
                    )}

                    {activeStep === 2 && (
                      <div className="space-y-2 text-muted-foreground">
                        <div className="text-emerald-400">&gt; evaluation_agent.score(STAR_rubric)</div>
                        <div className="p-3 rounded-lg bg-card border border-border/60 text-[11px] text-foreground/80 space-y-1.5">
                          <div className="flex justify-between">
                            <span>Technical Accuracy</span>
                            <span className="text-emerald-400 font-bold">94%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>STAR Structure</span>
                            <span className="text-cyan-400 font-bold">90%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Communication Pace</span>
                            <span className="text-emerald-400 font-bold">142 WPM (Optimal)</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}
