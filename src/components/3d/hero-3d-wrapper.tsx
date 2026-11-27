"use client";

import * as React from "react";
import { FallbackOrb } from "@/components/3d/fallback-orb";
import { SplineRobot } from "@/components/3d/spline-robot";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

export function Hero3DWrapper() {
  const prefersReducedMotion = React.useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  if (prefersReducedMotion) {
    return <FallbackOrb />;
  }

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] max-w-xl mx-auto flex items-center justify-center">
      <SplineRobot />
    </div>
  );
}

export default Hero3DWrapper;
