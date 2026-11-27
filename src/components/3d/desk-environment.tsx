"use client";

import * as React from "react";
import { type AvatarState } from "@/components/interview/live-interview-room";
import { CyberAvatarModel } from "@/components/3d/cyber-avatar-model";

interface DeskEnvironmentProps {
  avatarState?: AvatarState;
  amplitude?: number;
}

export function DeskEnvironment({
  avatarState = "idle",
  amplitude = 0,
}: DeskEnvironmentProps) {
  return (
    <group position={[0, 0, 0]}>
      <CyberAvatarModel state={avatarState} amplitude={amplitude} />
    </group>
  );
}

export default DeskEnvironment;
