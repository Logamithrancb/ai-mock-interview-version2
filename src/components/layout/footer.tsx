"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import {
  ShieldCheck,
  Zap,
  Mail,
  Phone,
  ArrowUpRight,
  Sparkles,
  Database,
  Lock,
} from "lucide-react";

// Social media SVG icons for clean vector rendering with zero external library overhead
function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0 0-3.34 1.67 1.67 0 0 0 0 3.34m1.4 9.74V9.93H5.06v8.57h2.8z" />
    </svg>
  );
}

function GitHubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function TwitterXIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function DiscordIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-slate-800/80 bg-slate-950 text-slate-300 font-sans overflow-hidden">
      {/* Top subtle cyan specular gradient line (Linear / Vercel style) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-5xl h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent pointer-events-none" />

      {/* Ambient bottom radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-t from-cyan-500/5 via-emerald-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <Container size="lg" className="pt-16 pb-12 sm:pt-20 sm:pb-16">
        {/* ========================================================
            TOP MAIN GRID: 4-COLUMN PREMIUM SAAS LAYOUT
            Desktop: 4 columns
            Tablet: 2 columns
            Mobile: 1 column vertically stacked
           ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* COLUMN 1: Brand & Contact Info (Spans 4 columns on large screens) */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center group transition-transform duration-200 active:scale-95"
              title="mockyone - AI Mock Interview Platform"
            >
              <Logo size="md" showBetaBadge={true} />
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Master high-stakes engineering interviews with lifelike 3D AI interviewers, procedural lip-sync, real-time voice feedback, and STAR-grounded diagnostics.
            </p>

            {/* Direct Contact Information */}
            <div className="space-y-2.5 pt-1 text-xs text-slate-300">
              <a
                href="mailto:logamithrancb@gmail.com"
                className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-400 transition-colors group cursor-pointer"
              >
                <div className="h-7 w-7 rounded-lg border border-slate-800 bg-slate-900/80 flex items-center justify-center text-slate-400 group-hover:border-cyan-500/40 group-hover:text-cyan-400 transition-colors shrink-0">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <span className="font-mono text-xs">logamithrancb@gmail.com</span>
              </a>

              <a
                href="tel:6374148903"
                className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-400 transition-colors group cursor-pointer"
              >
                <div className="h-7 w-7 rounded-lg border border-slate-800 bg-slate-900/80 flex items-center justify-center text-slate-400 group-hover:border-cyan-500/40 group-hover:text-cyan-400 transition-colors shrink-0">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                <span className="font-mono text-xs">+91 6374148903</span>
              </a>
            </div>

            {/* Social Media Links with glowing hover effects */}
            <div className="pt-2">
              <h5 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-3">
                Connect & Community
              </h5>
              <div className="flex items-center gap-2.5">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/logamithran-balasubramaniam-6160b4283/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Logamithran B on LinkedIn"
                  className="h-9 w-9 rounded-xl border border-slate-800 bg-slate-900/70 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/Logamithrancb"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Logamithran B on GitHub"
                  className="h-9 w-9 rounded-xl border border-slate-800 bg-slate-900/70 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>

                {/* X (Twitter) */}
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MockyOne on X"
                  className="h-9 w-9 rounded-xl border border-slate-800 bg-slate-900/70 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <TwitterXIcon className="h-3.5 w-3.5" />
                </a>

                {/* Discord */}
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MockyOne Community on Discord"
                  className="h-9 w-9 rounded-xl border border-slate-800 bg-slate-900/70 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <DiscordIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Product Capabilities (Spans 2-3 columns) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-cyan-400" />
              <span>Platform</span>
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#features"
                  className="text-slate-400 hover:text-cyan-300 transition-colors flex items-center justify-between group"
                >
                  <span>3D AI Interviewer</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-cyan-400" />
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-slate-400 hover:text-cyan-300 transition-colors flex items-center justify-between group"
                >
                  <span>Voice Loop Engine</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-cyan-400" />
                </Link>
              </li>
              <li>
                <Link
                  href="/interview/new"
                  className="text-slate-400 hover:text-cyan-300 transition-colors flex items-center justify-between group"
                >
                  <span>Code Sandbox</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                    Live
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/#pricing"
                  className="text-slate-400 hover:text-cyan-300 transition-colors flex items-center justify-between group"
                >
                  <span>Monetization & Plans</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-cyan-400" />
                </Link>
              </li>
              <li>
                <Link
                  href="/onboarding"
                  className="text-slate-400 hover:text-cyan-300 transition-colors flex items-center justify-between group"
                >
                  <span>Profile Calibration</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-cyan-400" />
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Resources & Guides (Spans 2-3 columns) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
              <Database className="h-3 w-3 text-emerald-400" />
              <span>Resources</span>
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-slate-400 hover:text-emerald-300 transition-colors flex items-center justify-between group"
                >
                  <span>Vector Grounding</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="text-slate-400 hover:text-emerald-300 transition-colors flex items-center justify-between group"
                >
                  <span>STAR Method Rubric</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-slate-400 hover:text-emerald-300 transition-colors flex items-center justify-between group"
                >
                  <span>Platform FAQ</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                </Link>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/logamithran-balasubramaniam-6160b4283/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-emerald-300 transition-colors flex items-center justify-between group"
                >
                  <span>Engineering Lead</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Logamithrancb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-emerald-300 transition-colors flex items-center justify-between group"
                >
                  <span>Source Architecture</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: System Trust & Live Infrastructure (Spans 4 columns) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
              <Lock className="h-3 w-3 text-cyan-400" />
              <span>System Trust & Security</span>
            </h4>

            {/* Trust Cards */}
            <div className="space-y-3">
              {/* Live Status Beacon */}
              <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-950/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs font-medium text-emerald-300">
                    All AI Systems Operational
                  </span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400/80 bg-emerald-900/40 px-2 py-0.5 rounded border border-emerald-700/50">
                  99.98% SLA
                </span>
              </div>

              {/* Zero Audio Retention Guarantee */}
              <div className="p-3 rounded-xl border border-slate-800 bg-slate-900/50 flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                <div className="space-y-0.5">
                  <div className="text-xs font-medium text-slate-200">
                    Zero Audio Retention
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    Audio streams are processed in ephemeral memory and purged immediately after turn synthesis.
                  </p>
                </div>
              </div>

              {/* Client-Side Vision Privacy */}
              <div className="p-3 rounded-xl border border-slate-800 bg-slate-900/50 flex items-start gap-2.5">
                <Zap className="h-4 w-4 text-cyan-400 mt-0.5 shrink-0" />
                <div className="space-y-0.5">
                  <div className="text-xs font-medium text-slate-200">
                    Client-Side Vision Processing
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    MediaPipe posture & gaze detection executes 100% locally in your browser. No webcam feed ever leaves your device.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            BOTTOM LEGAL & COPYRIGHT BAR
           ======================================================== */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <span>© 2026 mockyone Inc. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span>Crafted with care by Logamithran B.</span>
          </div>

          {/* Legal Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-slate-400">
            <Link href="/privacy" className="hover:text-cyan-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cyan-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/security" className="hover:text-cyan-400 transition-colors">
              Security Overview
            </Link>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-cyan-300 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>Next.js 16 • Dark First</span>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
