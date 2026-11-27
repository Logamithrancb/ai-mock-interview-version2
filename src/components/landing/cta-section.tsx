"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Bot,
  Zap,
  Terminal,
} from "lucide-react";

export function CtaSection() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-32 overflow-hidden border-t border-border/40">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[400px] sm:h-[500px] bg-gradient-to-tr from-cyan-500/10 via-emerald-500/10 to-teal-400/10 blur-3xl pointer-events-none -z-10" />

      <Container size="lg">
        {/* Main CTA Card with Linear/Vercel-style glowing borders */}
        <div className="relative rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden border border-slate-800/80 bg-gradient-to-b from-slate-900/90 via-slate-950/95 to-slate-950 shadow-2xl backdrop-blur-xl">
          {/* Subtle top edge specular highlight beam */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-xl h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent pointer-events-none" />

          {/* Background grid scanlines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.4)_51%)] bg-[length:100%_4px] opacity-25 pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
            {/* Pill Badge */}
            <div className="inline-flex items-center">
              <Badge
                variant="accent"
                className="px-3.5 py-1 text-xs font-mono tracking-wide gap-1.5 shadow-sm border border-cyan-500/30 bg-cyan-950/40 text-cyan-300"
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
                <span>Next-Generation AI Interview Coaching</span>
              </Badge>
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Ready to Ace Your{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                Next Interview?
              </span>
            </h2>

            {/* Subtitle / Description */}
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Practice smarter, improve your communication, and become interview-ready with MockyOne.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link href="/interview/new" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-13 px-8 text-base font-semibold gap-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-300 group cursor-pointer"
                >
                  <Bot className="h-5 w-5 text-slate-950 transition-transform duration-300 group-hover:scale-110" />
                  <span>Start Your Mock Interview</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>

              <Link href="#pricing" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-13 px-7 text-base font-medium border-slate-700 bg-slate-900/60 hover:bg-slate-850 hover:text-white text-slate-300 hover:border-slate-600 transition-all duration-200 cursor-pointer"
                >
                  <Terminal className="h-4 w-4 text-cyan-400 mr-2" />
                  <span>Explore Pricing & Features</span>
                </Button>
              </Link>
            </div>

            {/* Trust and Key Feature Points */}
            <div className="pt-6 sm:pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Real-time voice & 3D lip-sync</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-teal-400 shrink-0" />
                <span>STAR rubric & code evaluations</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CtaSection;
