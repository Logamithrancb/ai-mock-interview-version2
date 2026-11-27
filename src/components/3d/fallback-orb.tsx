"use client";

import * as React from "react";
import { type AvatarState } from "@/components/interview/live-interview-room";

interface FallbackOrbProps {
  state?: AvatarState;
  amplitude?: number; // 0.0 to 1.0
  className?: string;
}

export function FallbackOrb({
  state = "idle",
  amplitude = 0,
  className = "",
}: FallbackOrbProps) {
  // Color configuration based on avatar state
  const stateTheme = React.useMemo(() => {
    switch (state) {
      case "listening":
        return {
          glow: "from-emerald-500/30 via-teal-500/20 to-cyan-500/20",
          borderOuter: "border-emerald-400/40",
          borderInner: "border-emerald-400/60",
          coreBorder: "border-emerald-400/50",
          coreShadow: "shadow-[0_0_35px_rgba(16,185,129,0.35)]",
          eyeColor: "bg-emerald-400 shadow-[0_0_14px_#34d399]",
          barColor: "bg-emerald-400 shadow-[0_0_10px_#34d399]",
          chipColor: "text-emerald-400/90 border-emerald-500/40 bg-emerald-950/40",
          label: "LISTENING",
        };
      case "thinking":
        return {
          glow: "from-amber-500/30 via-orange-500/20 to-yellow-500/20",
          borderOuter: "border-amber-400/40",
          borderInner: "border-amber-400/60",
          coreBorder: "border-amber-400/50",
          coreShadow: "shadow-[0_0_35px_rgba(245,158,11,0.35)]",
          eyeColor: "bg-amber-400 shadow-[0_0_14px_#fbbf24]",
          barColor: "bg-amber-400 shadow-[0_0_10px_#fbbf24]",
          chipColor: "text-amber-400/90 border-amber-500/40 bg-amber-950/40",
          label: "ANALYZING",
        };
      case "speaking":
        return {
          glow: "from-cyan-500/35 via-teal-500/25 to-sky-400/30",
          borderOuter: "border-cyan-400/50",
          borderInner: "border-cyan-400/70",
          coreBorder: "border-cyan-400/60",
          coreShadow: "shadow-[0_0_40px_rgba(6,182,212,0.45)]",
          eyeColor: "bg-cyan-300 shadow-[0_0_16px_#22d3ee]",
          barColor: "bg-cyan-300 shadow-[0_0_10px_#22d3ee]",
          chipColor: "text-cyan-300 border-cyan-400/50 bg-cyan-950/40",
          label: "SPEAKING",
        };
      case "idle":
      default:
        return {
          glow: "from-cyan-500/25 via-emerald-500/20 to-teal-400/25",
          borderOuter: "border-cyan-400/30",
          borderInner: "border-emerald-400/30",
          coreBorder: "border-cyan-500/40",
          coreShadow: "shadow-[0_0_35px_rgba(6,182,212,0.25)]",
          eyeColor: "bg-cyan-400 shadow-[0_0_12px_#22d3ee]",
          barColor: "bg-cyan-400 shadow-[0_0_8px_#22d3ee]",
          chipColor: "text-cyan-400/80 border-cyan-500/30 bg-slate-900/60",
          label: "NOVA AI ONLINE",
        };
    }
  }, [state]);

  // Scaled height for equalizers based on state & real audio amplitude
  const isSpeaking = state === "speaking";
  const ampMultiplier = Math.max(amplitude, 0.2);

  return (
    <div
      className={`relative w-64 h-64 sm:w-72 sm:h-72 mx-auto flex items-center justify-center select-none ${className}`}
    >
      {/* 1. Dynamic Ambient Background Aura */}
      <div
        className={`absolute inset-2 rounded-full bg-gradient-to-tr ${stateTheme.glow} blur-2xl transition-all duration-700 animate-pulse`}
      />

      {/* 2. Outer Gyroscopic Cyber HUD Ring (Clockwise) */}
      <div
        className={`absolute inset-0 rounded-full border border-dashed ${stateTheme.borderOuter} animate-[spin_20s_linear_infinite]`}
      />

      {/* 3. Secondary Reverse Gyroscopic Ring */}
      <div
        className={`absolute -inset-2.5 rounded-full border border-dotted ${stateTheme.borderInner} animate-[spin_15s_linear_infinite_reverse]`}
      />

      {/* 4. Cybernetic Precision HUD Brackets */}
      <div
        className={`absolute inset-3.5 rounded-full border-t-2 border-b-2 ${stateTheme.borderOuter} animate-[spin_10s_ease-in-out_infinite]`}
      />

      {/* 5. Central Cybernetic Avatar Core */}
      <div
        className={`relative w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border ${stateTheme.coreBorder} ${stateTheme.coreShadow} flex flex-col items-center justify-center overflow-hidden transition-all duration-500`}
      >
        {/* Subtle grid scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_51%)] bg-[length:100%_4px] opacity-40 pointer-events-none" />

        {/* Digital Visor Matrix: Expressive Eyes */}
        <div className="relative z-10 flex items-center gap-6 mb-3">
          <div
            className={`w-4 h-2.5 rounded-full ${stateTheme.eyeColor} transition-transform duration-300 ${
              isSpeaking ? "scale-110" : "scale-100"
            }`}
          />
          <div
            className={`w-4 h-2.5 rounded-full ${stateTheme.eyeColor} transition-transform duration-300 ${
              isSpeaking ? "scale-110" : "scale-100"
            }`}
          />
        </div>

        {/* Real-time Dynamic Equalizer Waveform */}
        <div className="relative z-10 flex items-center gap-1.5 h-7">
          <div
            className={`w-1 rounded-full ${stateTheme.barColor} transition-all duration-150`}
            style={{
              height: isSpeaking
                ? `${Math.max(6, Math.min(24, 12 * ampMultiplier + Math.random() * 8))}px`
                : state === "listening"
                ? "10px"
                : "6px",
            }}
          />
          <div
            className={`w-1 rounded-full ${stateTheme.barColor} transition-all duration-150`}
            style={{
              height: isSpeaking
                ? `${Math.max(10, Math.min(26, 20 * ampMultiplier + Math.random() * 8))}px`
                : state === "listening"
                ? "16px"
                : "12px",
            }}
          />
          <div
            className={`w-1 rounded-full ${stateTheme.barColor} transition-all duration-150`}
            style={{
              height: isSpeaking
                ? `${Math.max(12, Math.min(28, 24 * ampMultiplier + Math.random() * 8))}px`
                : state === "thinking"
                ? "18px"
                : "8px",
            }}
          />
          <div
            className={`w-1 rounded-full ${stateTheme.barColor} transition-all duration-150`}
            style={{
              height: isSpeaking
                ? `${Math.max(10, Math.min(26, 18 * ampMultiplier + Math.random() * 8))}px`
                : state === "listening"
                ? "14px"
                : "10px",
            }}
          />
          <div
            className={`w-1 rounded-full ${stateTheme.barColor} transition-all duration-150`}
            style={{
              height: isSpeaking
                ? `${Math.max(6, Math.min(22, 10 * ampMultiplier + Math.random() * 6))}px`
                : state === "listening"
                ? "8px"
                : "5px",
            }}
          />
        </div>

        {/* Status Chip */}
        <div
          className={`relative z-10 mt-3 px-2 py-0.5 rounded-full border text-[9px] font-mono tracking-widest uppercase transition-all duration-500 ${stateTheme.chipColor}`}
        >
          {stateTheme.label}
        </div>
      </div>
    </div>
  );
}
