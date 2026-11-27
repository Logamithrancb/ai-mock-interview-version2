"use client";

import * as React from "react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How does the AI personalize interview questions to my experience?",
    a: "When you upload your PDF resume, we parse it into structured JSON and chunk your technical achievements into semantic vector embeddings stored in MongoDB Atlas. When you paste an optional job description, our Question Planner compares requirements against your background to build an interview agenda targeting your specific skill gaps.",
  },
  {
    q: "Can I use mockyone without microphone or audio access?",
    a: "Yes! While our primary experience is a real-time voice loop with neural speech synthesis and interruption support, there is a full text-chat fallback mode with accessible ARIA live regions and keyboard navigation.",
  },
  {
    q: "Is my video or audio recorded or saved on your servers?",
    a: "No. All camera-based analysis (eye contact and posture) runs 100% locally in your browser using Google MediaPipe. Your camera stream is never uploaded or saved. Transcripts and scores are encrypted and associated solely with your private account.",
  },
  {
    q: "What types of interviews are supported?",
    a: "mockyone supports Technical Coding (with an embedded Monaco editor), System Design & Architecture, Behavioral (evaluated strictly against the STAR method), and HR/General fit rounds.",
  },
  {
    q: "Can I export my evaluation reports?",
    a: "Yes. Pro candidates can export complete, beautifully formatted PDF reports including radar competency scores, filler-word diagnostics, and their personalized 7-day practice plan.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="py-24 border-t border-border/40 relative">
      <Container size="default" className="max-w-3xl">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline">Frequently Asked Questions</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Everything You Need to Know
          </h2>
          <p className="text-sm text-muted-foreground">
            Answers to common questions about our AI models, voice loop, and data privacy.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-semibold text-sm sm:text-base text-foreground">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-emerald-400" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
