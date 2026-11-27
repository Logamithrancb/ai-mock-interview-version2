import { describe, it, expect } from "vitest";
import { cn, formatDuration, capitalize } from "@/lib/utils";
import { env } from "@/env";

describe("Phase 0: Environment & Core Utilities", () => {
  it("should format durations accurately into MM:SS", () => {
    expect(formatDuration(0)).toBe("00:00");
    expect(formatDuration(65)).toBe("01:05");
    expect(formatDuration(1800)).toBe("30:00");
    expect(formatDuration(3599)).toBe("59:59");
  });

  it("should capitalize strings properly", () => {
    expect(capitalize("technical")).toBe("Technical");
    expect(capitalize("behavioral")).toBe("Behavioral");
    expect(capitalize("")).toBe("");
  });

  it("should merge tailwind classes properly using cn()", () => {
    const result = cn("px-4 py-2", "px-6", { "bg-emerald-500": true, "bg-red-500": false });
    expect(result).toBe("py-2 px-6 bg-emerald-500");
  });

  it("should have valid environment variables loaded", () => {
    expect(env.NEXT_PUBLIC_APP_NAME).toBe("mockyone");
    expect(env.AI_PROVIDER).toBe("gemini");
  });
});
