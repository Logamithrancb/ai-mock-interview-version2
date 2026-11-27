"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Hero3DWrapper } from "@/components/3d/hero-3d-wrapper";
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Bot } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 lg:pt-20 lg:pb-32 overflow-hidden">
      {/* Background radial ambient lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-emerald-500/15 via-teal-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-7">
            <div className="inline-flex items-center gap-2">
              <Badge variant="accent" className="px-3.5 py-1 gap-1.5 shadow-sm text-xs">
                <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" />
                <span>Next-Gen 3D AI Interview Simulator</span>
              </Badge>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              Master high-stakes engineering interviews with a{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                3D AI Interviewer
              </span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Live, adaptive voice mock interviews calibrated strictly to your resume and target job description. Complete with procedural lip-sync, Monaco code rounds, structured Zod scoring, and an actionable 7-day practice plan.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link href="/onboarding" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto gap-2 text-base h-12 px-8 shadow-lg shadow-emerald-500/20">
                  <Bot className="h-4 w-4" />
                  <span>Start Mock Interview</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="#how-it-works" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-base h-12 px-8">
                  How it Works
                </Button>
              </Link>
            </div>

            {/* Trust and Feature Bullets */}
            <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-muted-foreground border-t border-border/40">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Atlas Vector Search Grounding</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Swappable Gemini / Claude / OpenAI</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-cyan-400" />
                <span>Zero Audio Retention</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Avatar Scene */}
          <div className="lg:col-span-5 flex justify-center">
            <Hero3DWrapper />
          </div>
        </div>
      </Container>
    </section>
  );
}
