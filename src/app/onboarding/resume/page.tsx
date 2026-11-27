import { Container } from "@/components/ui/container";
import { ResumeUploader } from "@/components/resume/resume-uploader";

export const metadata = {
  title: "Upload Resume - mockyone",
  description: "Upload your resume for vector grounding and personalized mock questions.",
};

export default function ResumeOnboardingPage() {
  return (
    <div className="flex-1 py-12 md:py-16">
      <Container size="default" className="space-y-8">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Ground the AI in your <span className="text-emerald-500">Real Experience</span>
          </h1>
          <p className="text-sm text-muted-foreground">
            Our AI interviewer reads your past projects, skills, and architectures so behavioral and system design questions are directly tailored to you.
          </p>
        </div>

        <ResumeUploader />
      </Container>
    </div>
  );
}
