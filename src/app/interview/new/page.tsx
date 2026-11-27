import { Container } from "@/components/ui/container";
import { InterviewSetupForm } from "@/components/interview/interview-setup-form";
import { getInterviewPrefillData } from "@/app/actions/interview";

export const metadata = {
  title: "Setup Interview - mockyone",
  description: "Configure interview format, difficulty, and optional job description.",
};

export default async function NewInterviewPage() {
  const prefill = await getInterviewPrefillData();

  return (
    <div className="flex-1 py-12 md:py-16">
      <Container size="default" className="space-y-8">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Setup Your <span className="text-emerald-500">Mock Session</span>
          </h1>
          <p className="text-sm text-muted-foreground">
            Choose your desired interview format and difficulty. The Question Planner will synthesize your experience into a personalized 5-question agenda.
          </p>
        </div>

        <InterviewSetupForm
          initialRole={prefill.targetRole}
          initialSeniority={prefill.seniorityLevel}
          resumes={prefill.resumes}
        />
      </Container>
    </div>
  );
}
