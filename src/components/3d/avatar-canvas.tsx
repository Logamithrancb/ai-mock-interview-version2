"use client";

import * as React from "react";
import { FallbackOrb } from "@/components/3d/fallback-orb";
import { SplineRobot } from "@/components/3d/spline-robot";
import { type AvatarState } from "@/components/interview/live-interview-room";

interface AvatarCanvasProps {
  state: AvatarState;
  amplitude?: number;
  mode?: "spline" | "holo" | "3d";
  className?: string;
}

export function AvatarCanvas({
  state,
  amplitude = 0,
  mode = "spline",
  className = "",
}: AvatarCanvasProps) {
  return (
    <div
      className={`relative w-full h-[290px] sm:h-[330px] max-w-sm mx-auto flex items-center justify-center ${className}`}
    >
      {/* Ambient background glow modulated by state */}
      <div
        className={`absolute inset-0 blur-3xl pointer-events-none rounded-full transition-colors duration-500 ${
          state === "speaking"
            ? "bg-cyan-500/25"
            : state === "thinking"
            ? "bg-amber-500/25"
            : state === "listening"
            ? "bg-emerald-500/25"
            : "bg-cyan-500/15"
        }`}
      />

      {mode === "holo" ? (
        <FallbackOrb state={state} amplitude={amplitude} />
      ) : (
        <SplineRobot size="card" avatarState={state} />
      )}
    </div>
  );
}
