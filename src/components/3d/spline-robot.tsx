"use client";

import * as React from "react";
import { FallbackOrb } from "@/components/3d/fallback-orb";
import { type AvatarState } from "@/components/interview/live-interview-room";

const SPLINE_SCENE_URL =
  "https://prod.spline.design/YiJE1RXYk0aeLkyw/scene.splinecode";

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
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let isDisposed = false;
    let splineApp: {
      load: (url: string) => Promise<void>;
      setBackgroundColor: (color: string) => void;
      requestRender?: () => void;
      dispose: () => void;
    } | null = null;

    async function initSpline() {
      if (!canvas) return;
      try {
        const { Application } = await import("@splinetool/runtime");
        if (isDisposed) return;

        const app = new Application(canvas, {
          renderer: "webgl",
          renderMode: "auto",
        });
        splineApp = app;

        await app.load(SPLINE_SCENE_URL);
        if (isDisposed) {
          app.dispose();
          return;
        }

        // Force transparent WebGL canvas so the robot blends seamlessly with the site theme
        app.setBackgroundColor("transparent");
        app.requestRender?.();

        setIsLoaded(true);
      } catch {
        if (!isDisposed) {
          setHasError(true);
        }
      }
    }

    initSpline();

    return () => {
      isDisposed = true;
      try {
        splineApp?.dispose();
      } catch {
        // Ignore cleanup errors on unmount
      }
    };
  }, []);

  const containerHeightClass =
    size === "card"
      ? "h-[290px] sm:h-[320px]"
      : size === "mini"
      ? "h-[100px] w-[100px]"
      : "h-[400px] sm:h-[480px] lg:h-[540px]";

  const glowClass =
    avatarState === "speaking"
      ? "bg-cyan-500/25"
      : avatarState === "thinking"
      ? "bg-amber-500/25"
      : avatarState === "listening"
      ? "bg-emerald-500/25"
      : "bg-gradient-to-tr from-emerald-500/15 via-teal-500/15 to-cyan-500/20";

  return (
    <div
      className={`relative w-full ${containerHeightClass} flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Dynamic ambient radial lighting matching the robot and dark SaaS backdrop */}
      <div
        className={`absolute inset-6 blur-3xl pointer-events-none rounded-full transition-colors duration-700 -z-10 ${glowClass}`}
      />

      {/* Loading or error fallback */}
      {(!isLoaded || hasError) && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <FallbackOrb state={avatarState} className="scale-75" />
        </div>
      )}

      {/* Direct transparent WebGL canvas (no iframe, no Spline watermark badge) */}
      {!hasError && (
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D AI Robot - NOVA"
          className={`w-full h-full block bg-transparent transition-opacity duration-700 pointer-events-auto ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}

export default SplineRobot;
