"use client";

import * as React from "react";
import { FallbackOrb } from "@/components/3d/fallback-orb";
import { type AvatarState } from "@/components/interview/live-interview-room";

interface SplineRobotProps {
  className?: string;
  size?: "default" | "card" | "mini";
  avatarState?: AvatarState;
}

export function SplineRobot({
  className = "",
  size = "default",
  avatarState = "idle",
}: SplineRobotProps) {
  const [isLoaded, setIsLoaded] = React.useState(false);

  const containerHeightClass =
    size === "card"
      ? "h-[290px] sm:h-[320px]"
      : size === "mini"
      ? "h-[100px] w-[100px]"
      : "h-[400px] sm:h-[480px] lg:h-[540px]";

  return (
    <div
      className={`relative w-full ${containerHeightClass} flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Dynamic ambient radial lighting matching the robot */}
      <div
        className={`absolute inset-2 blur-3xl pointer-events-none rounded-full transition-colors duration-700 -z-10 ${
          avatarState === "speaking"
            ? "bg-cyan-500/25"
            : avatarState === "thinking"
            ? "bg-amber-500/25"
            : avatarState === "listening"
            ? "bg-emerald-500/25"
            : "bg-cyan-500/15"
        }`}
      />

      {/* Loading fallback until Spline Viewer initializes */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <FallbackOrb state={avatarState} className="scale-75" />
        </div>
      )}

      {/* Seamless Spline 3D Robot Embed (Isolates viewer console errors from Next.js devtools overlay) */}
      <iframe
        src="/spline-robot.html?v=transparent-1.2"
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full border-0 bg-transparent transition-opacity duration-700 pointer-events-auto ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        title="Interactive Spline 3D Robot - NOVA"
        allow="accelerometer; gyroscope"
      />
    </div>
  );
}

export default SplineRobot;
