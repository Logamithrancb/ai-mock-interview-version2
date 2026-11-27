"use client";

import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Alex Chen",
    role: "L5 Software Engineer at Google",
    comment:
      "mockyone was the exact drill I needed before my on-site rounds. The 3D interviewer's follow-up questions probed race conditions and edge cases in my past projects with shocking realism.",
    rating: 5,
    tag: "Target: Google L5",
  },
  {
    name: "Maya Patel",
    role: "Full-Stack Engineer at Stripe",
    comment:
      "The Monaco coding round coupled with speech interruption made it feel like a real tech screen. The 7-day practice plan helped me fix my STAR framework weaknesses in 48 hours.",
    rating: 5,
    tag: "Target: Stripe",
  },
  {
    name: "David Kim",
    role: "Senior Backend Engineer at Meta",
    comment:
      "The Atlas vector resume grounding meant I didn't get generic LeetCode trivia. It drilled into the exact microservice architectures I built at my previous startup.",
    rating: 5,
    tag: "Target: Meta E5",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 border-t border-border/40 relative">
      <Container size="lg">
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <Badge variant="outline">Verified Outcomes</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Proven Results with Tier-1 Engineers
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Over 1,200 mock sessions completed with an average candidate score boost of +34%.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Card key={i} className="border-border/60 bg-card/40 backdrop-blur-xl flex flex-col justify-between">
              <CardHeader className="space-y-3 pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <Badge variant="accent" className="text-[10px]">
                    {t.tag}
                  </Badge>
                </div>
                <Quote className="h-5 w-5 text-emerald-400/50" />
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs sm:text-sm text-foreground/90 italic leading-relaxed">
                  &quot;{t.comment}&quot;
                </p>
                <div className="pt-2 border-t border-border/40">
                  <div className="font-semibold text-sm text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
