import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Bot, Mic, Code2, Database, LineChart, BrainCircuit } from "lucide-react";

const FEATURES = [
  {
    icon: Bot,
    title: "Adaptive 3D Interviewer",
    description:
      "A procedural WebGL avatar that animates between listening, thinking, and speaking states with amplitude-matched lip movement.",
    badge: "WebGL / R3F",
    color: "emerald",
  },
  {
    icon: Mic,
    title: "Dual-Engine Voice Loop",
    description:
      "Streaming STT and neural TTS with instant interruption detection, backed by native browser Web Speech API for seamless offline dev.",
    badge: "Deepgram / ElevenLabs",
    color: "cyan",
  },
  {
    icon: Code2,
    title: "Monaco Code Sandbox",
    description:
      "Embedded code editor with multi-language syntax highlighting. The AI inspects code snapshots and tests your edge cases.",
    badge: "Monaco Editor",
    color: "teal",
  },
  {
    icon: Database,
    title: "MongoDB Atlas Vector Grounding",
    description:
      "PDF resume parsing and vector search via MongoDB Atlas Vector Search to craft personalized technical questions challenging your past work.",
    badge: "Atlas Vector Search",
    color: "emerald",
  },
  {
    icon: LineChart,
    title: "Zod Structured Scoring",
    description:
      "Rigid evaluation schemas assessing communication, technical depth, STAR methodology, speaking pace, and filler words.",
    badge: "Zod Validated",
    color: "cyan",
  },
  {
    icon: BrainCircuit,
    title: "7-Day Personalized Prep Plan",
    description:
      "Our AI Coach translates your score variances and gaps into an actionable day-by-day practice syllabus with curated challenges.",
    badge: "AI Coach Agent",
    color: "teal",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 border-t border-border/40 relative">
      <Container size="lg">
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <Badge variant="outline">Enterprise Architecture</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Engineered for FAANG-Grade Realism
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Every feature is designed from the ground up to eliminate mock interview artificiality and reflect Tier-1 standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <Card
                key={i}
                className="hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 group"
              >
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center transition-transform group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant="accent" className="text-[10px] py-0 px-2">
                      {f.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:text-emerald-400 transition-colors">
                    {f.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {f.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
