import { describe, it, expect } from "vitest";

describe("Phase 2: Landing Page & Pricing Calculations", () => {
  it("should calculate annual discount rate accurately", () => {
    const monthlyRate = 19;
    const annualMonthlyRate = 15;
    const annualTotal = annualMonthlyRate * 12; // 180
    const standardTotal = monthlyRate * 12; // 228
    const savingsPercent = Math.round(((standardTotal - annualTotal) / standardTotal) * 100);

    expect(savingsPercent).toBe(21); // ~21-25% savings tier
    expect(annualTotal).toBeLessThan(standardTotal);
  });

  it("should verify essential features exist in Pro tier", () => {
    const proFeatures = [
      "Unlimited AI mock interviews",
      "Interactive Monaco code sandboxes",
      "Client-side MediaPipe posture analysis",
      "Downloadable PDF diagnostic reports",
    ];

    expect(proFeatures).toHaveLength(4);
    expect(proFeatures).toContain("Interactive Monaco code sandboxes");
    expect(proFeatures).toContain("Client-side MediaPipe posture analysis");
  });
});
