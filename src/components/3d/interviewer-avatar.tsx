"use client";

import * as React from "react";
import { CyberAvatarModel, type AvatarState } from "@/components/3d/cyber-avatar-model";

interface InterviewerAvatarProps {
  state: AvatarState;
  amplitude?: number; // 0.0 to 1.0 (from Web Audio / Speech Synthesis)
}

export function InterviewerAvatar({ state, amplitude = 0 }: InterviewerAvatarProps) {
  return (
    <CyberAvatarModel
      state={state}
      amplitude={amplitude}
      interactiveCursor={true}
    />
  );
}
