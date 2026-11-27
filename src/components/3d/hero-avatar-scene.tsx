"use client";

import * as React from "react";
import { CyberAvatarModel } from "@/components/3d/cyber-avatar-model";

export function HeroAvatarScene() {
  return (
    <CyberAvatarModel
      state="idle"
      amplitude={0.2}
      interactiveCursor={true}
    />
  );
}
