"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { uploadAndParseResume } from "@/app/actions/resume";
import { type IParsedResumeData as ParsedResume } from "@/lib/db/models";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  ArrowRight,
  Briefcase,
  Layers,
  Code2,
} from "lucide-react";

type UploadStage = "idle" | "uploading" | "parsing" | "vectorizing" | "completed" | "error";

export function ResumeUploader() {
  const router = useRouter();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = React.useState(false);
  const [stage, setStage] = React.useState<UploadStage>("idle");
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [parsedResult, setParsedResult] = React.useState<ParsedResume | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = async (file: File) => {
    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      setErrorMessage("Please upload a PDF document (.pdf)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("File size exceeds 5MB limit");
      return;
    }

    setSelectedFile(file);
    setErrorMessage(null);
    setStage("uploading");

    // Stepped UX indicators
    const timer1 = setTimeout(() => setStage("parsing"), 600);
    const timer2 = setTimeout(() => setStage("vectorizing"), 1600);

    const formData = new FormData();
    formData.append("file", file);

    const res = await uploadAndParseResume(formData);
    clearTimeout(timer1);
    clearTimeout(timer2);

    if (res.success && res.parsedData) {
      setParsedResult(res.parsedData);
      setStage("completed");
    } else {
      setErrorMessage(res.message || "Failed to process resume. Please try another PDF.");
      setStage("error");
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Upload Box */}
      {stage !== "completed" ? (
        <Card className="border-border/80 shadow-2xl overflow-hidden">
          <CardHeader className="space-y-1.5 border-b border-border/40 pb-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <FileText className="h-4 w-4" />
              </div>
              <CardTitle className="text-xl">Step 2 of 2: Upload Your Resume</CardTitle>
            </div>
            <CardDescription>
              We extract your core skills, projects, and work history into pgvector embeddings so the AI can challenge your actual experience.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-8 pb-8">
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={handleChange}
            />

            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-4 ${
                dragActive
                  ? "border-primary bg-primary/10 scale-[1.01]"
                  : "border-border/80 hover:border-emerald-500/50 hover:bg-muted/30"
              }`}
            >
              <div className="h-14 w-14 rounded-2xl bg-primary/10 text-emerald-400 flex items-center justify-center shadow-inner">
                {stage === "idle" || stage === "error" ? (
                  <UploadCloud className="h-7 w-7" />
                ) : (
                  <Loader2 className="h-7 w-7 animate-spin text-emerald-400" />
                )}
              </div>

              {stage === "idle" && (
                <div className="space-y-2">
                  <p className="text-base font-semibold text-foreground">
                    Click to select or drag and drop your resume (PDF)
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Maximum file size 5MB • Safe & private • Never used for public training
                  </p>
                </div>
              )}

              {stage === "uploading" && (
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-foreground">Uploading {selectedFile?.name}...</p>
                  <p className="text-xs text-muted-foreground">Reading document stream...</p>
                </div>
              )}

              {stage === "parsing" && (
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-foreground">Analyzing Technical Highlights...</p>
                  <p className="text-xs text-muted-foreground">Extracting projects, skills, and architectures...</p>
                </div>
              )}

              {stage === "vectorizing" && (
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-foreground">Generating pgvector Embeddings...</p>
                  <p className="text-xs text-muted-foreground">Indexing career highlights for adaptive questioning...</p>
                </div>
              )}

              {stage === "error" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2 text-destructive font-medium text-sm">
                    <AlertCircle className="h-4 w-4" />
                    <span>{errorMessage}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Click to choose a different PDF file</p>
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter className="flex justify-between border-t border-border/40 pt-4">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => router.push("/interview/new")}
              className="text-xs text-muted-foreground"
            >
              Skip resume upload for now
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              disabled={stage !== "idle" && stage !== "error"}
            >
              Select File
            </Button>
          </CardFooter>
        </Card>
      ) : (
        /* Parsed Resume Preview Card */
        <Card className="border-emerald-500/40 shadow-2xl">
          <CardHeader className="space-y-2 border-b border-border/40 pb-6 bg-emerald-500/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Resume Grounding Verified</CardTitle>
                  <CardDescription className="text-xs">
                    {selectedFile?.name} successfully parsed & vectorized
                  </CardDescription>
                </div>
              </div>
              <Badge variant="success">pgvector Indexed</Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 pt-6">
            {/* Summary */}
            {parsedResult?.summary && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                  Candidate Overview
                </h4>
                <p className="text-sm text-foreground/90 leading-relaxed bg-background/50 p-3.5 rounded-xl border border-border/60">
                  {parsedResult.summary}
                </p>
              </div>
            )}

            {/* Extracted Skills */}
            {parsedResult?.skills && parsedResult.skills.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-cyan-400" />
                  Detected Technical Competencies ({parsedResult.skills.length})
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {parsedResult.skills.map((skill) => (
                    <Badge key={skill} variant="accent" className="text-xs px-2.5 py-0.5">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Projects highlights */}
            {parsedResult?.projects && parsedResult.projects.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-teal-400" />
                  Key Projects
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {parsedResult.projects.map((proj, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl border border-border/60 bg-background/40 space-y-2"
                    >
                      <div className="font-semibold text-sm text-foreground">{proj.name}</div>
                      <p className="text-xs text-muted-foreground line-clamp-2">{proj.description}</p>
                      {proj.techStack && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {proj.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] px-2 py-0.5 rounded-md bg-muted text-foreground/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Experience highlights */}
            {parsedResult?.experience && parsedResult.experience.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-emerald-400" />
                  Work Experience
                </h4>
                <div className="space-y-2">
                  {parsedResult.experience.map((exp, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl border border-border/60 bg-background/30 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-semibold text-foreground">{exp.role}</span>
                        <span className="text-muted-foreground"> • {exp.company}</span>
                      </div>
                      <Badge variant="outline" className="text-[10px]">
                        {exp.duration}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>

          <CardFooter className="flex justify-between border-t border-border/40 pt-6">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setStage("idle");
                setParsedResult(null);
              }}
            >
              Upload Different PDF
            </Button>
            <Button
              size="lg"
              className="gap-2"
              onClick={() => router.push("/interview/new")}
            >
              <span>Setup Interview Session</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
