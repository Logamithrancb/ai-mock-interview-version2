"use client";

import * as React from "react";
import { AvatarCanvas } from "@/components/3d/avatar-canvas";
import { FallbackOrb } from "@/components/3d/fallback-orb";
import { type AvatarState } from "@/components/interview/live-interview-room";
import { Volume2, Bot } from "lucide-react";

interface DeskWorkstationRoomProps {
  avatarState: AvatarState;
  amplitude?: number;
  viewMode: "desk" | "monitor";
  onToggleViewMode?: (mode: "desk" | "monitor") => void;
  screenContent: React.ReactNode;
}

export function DeskWorkstationRoom({
  avatarState,
  amplitude = 0,
  viewMode,
  screenContent,
}: DeskWorkstationRoomProps) {
  // Use the 3D Spline Robot (NOVA) from the hero/dashboard as default, with option to view Holo Orb
  const [avatarMode, setAvatarMode] = React.useState<"spline" | "holo">("spline");

  // Ambient bias light glow color based on avatar state
  const stateColorGlow = React.useMemo(() => {
    switch (avatarState) {
      case "listening":
        return "rgba(16, 185, 129, 0.28)"; // Emerald
      case "thinking":
        return "rgba(245, 158, 11, 0.28)"; // Amber
      case "speaking":
        return "rgba(6, 182, 212, 0.35)"; // Cyan
      case "idle":
      default:
        return "rgba(14, 165, 233, 0.2)"; // Sky
    }
  }, [avatarState]);

  const stateBorderColor = React.useMemo(() => {
    switch (avatarState) {
      case "listening":
        return "border-emerald-500/50 shadow-emerald-500/20";
      case "thinking":
        return "border-amber-500/50 shadow-amber-500/20";
      case "speaking":
        return "border-cyan-400/60 shadow-cyan-400/30";
      case "idle":
      default:
        return "border-cyan-500/30 shadow-cyan-500/10";
    }
  }, [avatarState]);

  return (
    <div className="relative w-full h-full bg-[#070b14] overflow-hidden flex flex-col items-center justify-center font-sans select-none">
      {/* Dynamic Background LED Bias Lighting (reflecting off the room wall) */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] rounded-full blur-[120px] pointer-events-none transition-all duration-700"
        style={{ background: stateColorGlow }}
      />

      {/* ========================================================
          MAIN WORKSTATION STAGE (DESK VIEW vs MONITOR VIEW)
         ======================================================== */}
      <div
        className={`relative w-full h-full flex items-center justify-center transition-all duration-700 ease-out ${
          viewMode === "monitor"
            ? "p-2 sm:p-4 scale-100"
            : "p-4 sm:p-6 lg:p-8 scale-[0.93] lg:scale-[0.96]"
        }`}
      >
        <div className="relative w-full max-w-7xl h-full flex flex-col items-center justify-center">
          {/* Workstation Container: Monitor + Side Holographic AI Avatar */}
          <div className="relative w-full h-[calc(100vh-8.5rem)] max-h-[820px] flex items-center justify-center gap-6">
            
            {/* 1. PHYSICAL COMPUTER MONITOR (THE INTERVIEW HAPPENS ON THIS SCREEN) */}
            <div
              className={`relative h-full flex flex-col items-center justify-center transition-all duration-700 ${
                viewMode === "monitor"
                  ? "w-full max-w-full"
                  : "w-full lg:w-[74%] xl:w-[76%]"
              }`}
            >
              {/* Overhead ScreenBar Desk Lamp */}
              <div className="relative z-20 flex flex-col items-center">
                <div className="w-80 h-2.5 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 rounded-full border border-slate-600/70 shadow-lg flex items-center justify-center">
                  <div className="w-64 h-1 bg-amber-200/90 rounded-full shadow-[0_0_12px_#fde68a]" />
                </div>
                <div className="w-4 h-1.5 bg-slate-800 border-x border-slate-700" />
              </div>

              {/* Monitor Chassis Bezel */}
              <div
                className={`relative w-full flex-1 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 p-2 sm:p-3 border-2 transition-all duration-500 shadow-2xl flex flex-col overflow-hidden ${stateBorderColor}`}
              >
                {/* Physical Monitor Glass Display (Inside which the interview runs) */}
                <div className="relative w-full flex-1 rounded-xl overflow-hidden bg-slate-950 shadow-inner">
                  {screenContent}

                  {/* Floating PiP NOVA AI Mini-Card when in Monitor Focus */}
                  {viewMode === "monitor" && (
                    <div className="absolute top-4 right-4 z-30 animate-in fade-in slide-in-from-top-2 duration-300 pointer-events-auto">
                      <div className="flex items-center gap-3 bg-slate-950/90 backdrop-blur-xl border border-cyan-500/40 rounded-2xl px-3 py-2 shadow-[0_0_25px_rgba(6,182,212,0.3)]">
                        <div className="w-10 h-10 rounded-full bg-slate-900 border border-cyan-400/40 flex items-center justify-center overflow-hidden shrink-0">
                          <FallbackOrb state={avatarState} amplitude={amplitude} className="w-12 h-12 scale-50" />
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5">
                            <Bot className="h-3 w-3 text-cyan-400" />
                            <span className="text-[11px] font-mono font-bold text-slate-100">NOVA AI</span>
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                avatarState === "speaking"
                                  ? "bg-cyan-400 animate-ping"
                                  : avatarState === "thinking"
                                  ? "bg-amber-400 animate-pulse"
                                  : "bg-emerald-400"
                              }`}
                            />
                          </div>
                          <span className="text-[9px] font-mono text-cyan-300/80 uppercase">
                            {avatarState === "speaking"
                              ? "Voice Synthesizing"
                              : avatarState === "thinking"
                              ? "Evaluating Answer"
                              : "Listening Attentively"}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Monitor Bottom Chin & Power LED */}
                <div className="h-4 sm:h-5 w-full flex items-center justify-between px-4 pt-1">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-500 tracking-wider">
                    <span>MOCKYONE • WORKSTATION 4K</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                        avatarState === "speaking"
                          ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                          : avatarState === "thinking"
                          ? "bg-amber-400 shadow-[0_0_8px_#f59e0b]"
                          : "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Monitor Aluminum Stand & Heavy Base */}
              <div className="relative z-10 flex flex-col items-center shrink-0">
                <div className="w-12 h-5 bg-gradient-to-b from-slate-800 to-slate-900 border-x border-slate-700" />
                <div className="w-44 h-2.5 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 rounded-md border border-slate-600 shadow-md" />
              </div>
            </div>

            {/* 2. DEDICATED 3D AI INTERVIEWER ("NOVA") HOLOGRAPHIC STAGE */}
            {viewMode === "desk" && (
              <div className="hidden lg:flex flex-col items-center justify-center w-[26%] xl:w-[24%] h-full animate-in fade-in slide-in-from-right-4 duration-500">
                {/* Holographic Emitter Column */}
                <div className="relative w-full flex flex-col items-center bg-slate-950/75 rounded-2xl border border-cyan-500/35 p-3.5 backdrop-blur-xl shadow-[0_0_40px_rgba(6,182,212,0.15)]">
                  {/* Header Badge & Model Switcher */}
                  <div className="flex items-center justify-between w-full px-1 pb-2.5 border-b border-slate-800/80 mb-1">
                    <div className="flex items-center gap-1.5">
                      <Bot className="h-4 w-4 text-cyan-400" />
                      <span className="text-xs font-mono font-bold text-slate-200">
                        NOVA • 3D AI
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {/* Visual Mode Selector: 3D NOVA Spline vs Holo Orb */}
                      <button
                        onClick={() => setAvatarMode((prev) => (prev === "spline" ? "holo" : "spline"))}
                        className="px-2 py-0.5 rounded text-[9px] font-mono border border-slate-700 bg-slate-900/80 text-cyan-400 hover:border-cyan-500/60 transition-colors"
                        title="Toggle 3D Robot / Holographic Orb visual mode"
                      >
                        {avatarMode === "spline" ? "3D NOVA" : "HOLO ORB"}
                      </button>

                      <span
                        className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full ${
                          avatarState === "speaking"
                            ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40"
                            : avatarState === "thinking"
                            ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                            : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                        }`}
                      >
                        {avatarState}
                      </span>
                    </div>
                  </div>

                  {/* High-Fidelity 3D Avatar Scene */}
                  <div className="relative w-full h-[320px] flex items-center justify-center overflow-hidden">
                    <AvatarCanvas
                      state={avatarState}
                      amplitude={amplitude}
                      mode={avatarMode}
                    />
                  </div>

                  {/* Holographic Projector Pedestal Base */}
                  <div className="relative z-10 w-44 flex flex-col items-center mt-[-10px]">
                    <div className="w-32 h-2.5 rounded-full border border-cyan-400/50 bg-cyan-500/15 shadow-[0_0_18px_rgba(6,182,212,0.45)]" />
                    <div className="w-40 h-2.5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-b-xl border border-slate-700" />
                  </div>

                  {/* Real-time Status / Voice Pulse */}
                  <div className="w-full pt-3 flex items-center justify-center gap-2 text-[10px] font-mono text-slate-400">
                    <Volume2
                      className={`h-3 w-3 ${
                        avatarState === "speaking" ? "text-cyan-400 animate-bounce" : "text-slate-600"
                      }`}
                    />
                    <span>
                      {avatarState === "speaking"
                        ? "Synthesizing live audio"
                        : avatarState === "thinking"
                        ? "Evaluating candidate depth"
                        : "Listening attentively"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ========================================================
              PHYSICAL DESK ACCESSORIES (KEYBOARD, MOUSEPAD, MAT)
              Visible in Desk View to give that cozy Henry Heffernan atmosphere
             ======================================================== */}
          {viewMode === "desk" && (
            <div className="relative w-full max-w-4xl h-14 mt-[-6px] flex items-center justify-between px-8 bg-gradient-to-b from-slate-900/90 via-slate-950 to-black rounded-b-3xl border-b-2 border-x border-slate-800/80 shadow-[0_15px_30px_rgba(0,0,0,0.8)] animate-in fade-in duration-700">
              {/* Backlit Mechanical Keyboard with state-reactive underglow */}
              <div className="relative flex items-center justify-center mx-auto">
                <div
                  className="w-80 h-8 rounded-lg bg-slate-900 border border-slate-700/80 flex items-center justify-center gap-1.5 shadow-inner transition-colors duration-500"
                  style={{ boxShadow: `0 4px 15px ${stateColorGlow}` }}
                >
                  <div className="w-12 h-4 rounded bg-slate-800/80 border border-slate-700 text-[8px] font-mono text-slate-400 flex items-center justify-center">
                    SPACE
                  </div>
                  <div className="w-8 h-4 rounded bg-slate-800/80 border border-slate-700 text-[8px] font-mono text-slate-400 flex items-center justify-center">
                    TAB
                  </div>
                  <div className="w-16 h-4 rounded bg-slate-800/80 border border-slate-700 text-[8px] font-mono text-slate-400 flex items-center justify-center">
                    ENTER
                  </div>
                </div>
              </div>

              {/* Wireless Gaming Mouse with glowing scroll wheel */}
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-7 h-11 rounded-full bg-slate-900 border border-slate-700 shadow-md flex flex-col items-center pt-1.5">
                  <div
                    className="w-1.5 h-3 rounded-full transition-colors duration-500"
                    style={{ background: stateColorGlow.replace("0.28", "0.9").replace("0.35", "0.9") }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
