import { Container } from "@/components/ui/container";
import { OnboardingForm } from "@/components/onboarding/onboarding-form";

export const metadata = {
  title: "Onboarding - mockyone",
  description: "Configure your target role, experience level, and core technologies.",
};

export default function OnboardingPage() {
  return (
    <div className="flex-1 py-12 md:py-16">
      <Container size="default" className="space-y-8">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Welcome to <span className="text-cyan-400">mockyone</span>
          </h1>
          <p className="text-sm text-muted-foreground">
            Let&apos;s personalize your AI mock interviews. We use your target role and tech stack to calibrate question difficulty, STAR expectations, and code evaluations.
          </p>
        </div>

        <OnboardingForm />
      </Container>
    </div>
  );
}
