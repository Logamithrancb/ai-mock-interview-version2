"use client";

import * as React from "react";
import { formatDuration } from "@/lib/utils";
import { MonacoCodePanel } from "@/components/interview/monaco-code-panel";
import { CameraAnalysisPanel } from "@/components/interview/camera-analysis-panel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/ui/logo";
import {
  Mic,
  MicOff,
  Code2,
  Camera,
  Square,
  Send,
  Loader2,
  Bot,
  User,
  Volume2,
  Layers,
  Sparkles,
} from "lucide-react";
import { type AvatarState, type MessageTurn } from "@/components/interview/live-interview-room";

interface InterviewScreenOSProps {
  interviewId: string;
  targetRole: string;
  interviewType: string;
  difficulty: string;
  durationMinutes: number;
  secondsRemaining: number;
  messages: MessageTurn[];
  avatarState: AvatarState;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  onSendMessage: (text: string) => void;
  onEndSession: () => void;
}

export function InterviewScreenOS({
  targetRole,
  interviewType,
  difficulty,
  durationMinutes,
  secondsRemaining,
  messages,
  avatarState,
  voiceEnabled,
  onToggleVoice,
  onSendMessage,
  onEndSession,
}: InterviewScreenOSProps) {
  const [activeTab, setActiveTab] = React.useState<"split" | "chat" | "code" | "camera">("split");
  const [inputText, setInputText] = React.useState("");
  const transcriptEndRef = React.useRef<HTMLDivElement>(null);

  // Auto-scroll transcript
  React.useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputText.trim();
    if (!text || avatarState === "thinking" || avatarState === "speaking") return;
    setInputText("");
    onSendMessage(text);
  };

  const handleCodeSubmit = (code: string) => {
    onSendMessage(`Here is my implementation:\n\`\`\`typescript\n${code}\n\`\`\``);
  };

  const currentQuestionIndex = Math.min(
    messages.filter((m) => m.role === "interviewer").length,
    5
  );

  return (
    <div className="w-full h-full min-h-[560px] bg-slate-950 text-slate-100 flex flex-col rounded-xl overflow-hidden border border-slate-700/60 shadow-2xl font-sans select-text">
      {/* 1. OS Window Header Bar */}
      <div className="h-11 bg-slate-900/90 border-b border-slate-800 px-4 flex items-center justify-between shrink-0">
        {/* Left: Window Controls & Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 cursor-pointer" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 cursor-pointer" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 cursor-pointer" />
          </div>

          <div className="h-4 w-px bg-slate-700 mx-1" />

          <div className="flex items-center gap-2">
            <Logo variant="icon" size="sm" className="w-4 h-4" />
            <span className="text-xs font-mono font-semibold tracking-wide text-slate-200">
              MOCKYONE OS • {targetRole} ({interviewType})
            </span>
            <Badge variant="accent" className="text-[10px] py-0 px-1.5 capitalize font-mono">
              {difficulty}
            </Badge>
          </div>
        </div>

        {/* Center: View Switcher Tabs */}
        <div className="flex items-center bg-slate-950/60 p-1 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab("split")}
            className={`px-3 py-1 rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === "split"
                ? "bg-slate-800 text-cyan-400 font-medium shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Layers className="h-3 w-3" />
            <span>Split IDE</span>
          </button>
          <button
            onClick={() => setActiveTab("chat")}
            className={`px-3 py-1 rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === "chat"
                ? "bg-slate-800 text-cyan-400 font-medium shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Bot className="h-3 w-3" />
            <span>Chat Only</span>
          </button>
          <button
            onClick={() => setActiveTab("code")}
            className={`px-3 py-1 rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === "code"
                ? "bg-slate-800 text-cyan-400 font-medium shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Code2 className="h-3 w-3" />
            <span>Monaco Editor</span>
          </button>
          <button
            onClick={() => setActiveTab("camera")}
            className={`px-3 py-1 rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === "camera"
                ? "bg-slate-800 text-cyan-400 font-medium shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Camera className="h-3 w-3" />
            <span>Posture</span>
          </button>
        </div>

        {/* Right: Live Timer & End Button */}
        <div className="flex items-center gap-3">
          <div
            className={`font-mono text-xs px-2.5 py-1 rounded-md border flex items-center gap-1.5 ${
              secondsRemaining < 300
                ? "bg-rose-500/15 border-rose-500/40 text-rose-400 animate-pulse"
                : "bg-slate-950/80 border-slate-800 text-emerald-400"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>{formatDuration(secondsRemaining)}</span>
          </div>

          <Button
            variant="destructive"
            size="sm"
            onClick={onEndSession}
            className="h-7 text-xs px-2.5 gap-1 font-mono"
          >
            <Square className="h-2.5 w-2.5 fill-current" />
            <span>Finish</span>
          </Button>
        </div>
      </div>

      {/* 2. Main Workstation Workspace */}
      <div className="flex-1 grid grid-cols-12 overflow-hidden bg-slate-950">
        {/* Left / Primary: Interactive Chat & Transcript */}
        <div
          className={`${
            activeTab === "split"
              ? "col-span-6 border-r border-slate-800/80"
              : activeTab === "chat"
              ? "col-span-12"
              : "hidden"
          } flex flex-col h-full overflow-hidden bg-slate-950/70`}
        >
          {/* Sub-header status bar */}
          <div className="h-9 px-4 bg-slate-900/40 border-b border-slate-800/60 flex items-center justify-between text-xs text-slate-400 font-mono shrink-0">
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  avatarState === "speaking"
                    ? "bg-cyan-400 animate-ping"
                    : avatarState === "thinking"
                    ? "bg-amber-400 animate-pulse"
                    : avatarState === "listening"
                    ? "bg-emerald-400"
                    : "bg-slate-600"
                }`}
              />
              <span className="text-slate-200 font-medium">NOVA • {avatarState.toUpperCase()}</span>
              {avatarState === "speaking" && (
                <span className="text-[10px] text-cyan-400 flex items-center gap-1 ml-2">
                  <Volume2 className="h-3 w-3 animate-pulse" />
                  Streaming Voice
                </span>
              )}
            </div>

            <div className="text-[11px] text-slate-400">
              Question {currentQuestionIndex} of 5
            </div>
          </div>

          {/* Transcript Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-xs sm:text-sm">
            {messages.map((turn) => {
              const isInterviewer = turn.role === "interviewer";
              return (
                <div
                  key={turn.id}
                  className={`flex gap-3 max-w-[92%] ${
                    isInterviewer ? "mr-auto" : "ml-auto flex-row-reverse"
                  }`}
                >
                  <div
                    className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 text-white ${
                      isInterviewer
                        ? "bg-emerald-600 shadow-sm"
                        : "bg-cyan-600 shadow-sm"
                    }`}
                  >
                    {isInterviewer ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                  </div>

                  <div className="space-y-1">
                    <div
                      className={`text-[10px] font-mono ${
                        isInterviewer ? "text-emerald-400" : "text-cyan-400 text-right"
                      }`}
                    >
                      {isInterviewer ? "NOVA (AI Interviewer)" : "Candidate"}
                    </div>
                    <div
                      className={`p-3 rounded-xl leading-relaxed whitespace-pre-wrap ${
                        isInterviewer
                          ? "bg-slate-900 border border-slate-800 text-slate-200"
                          : "bg-cyan-900/60 border border-cyan-700/60 text-cyan-100 font-medium"
                      }`}
                    >
                      {turn.content || (
                        <span className="flex items-center gap-1.5 text-xs text-slate-400 animate-pulse font-mono">
                          <Loader2 className="h-3 w-3 animate-spin text-cyan-400" />
                          Synthesizing question...
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={transcriptEndRef} />
          </div>

          {/* Input & Voice Controls Dock */}
          <div className="p-3 bg-slate-900/80 border-t border-slate-800 shrink-0">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <Button
                type="button"
                variant={voiceEnabled ? "default" : "outline"}
                size="sm"
                onClick={onToggleVoice}
                className={`h-9 px-3 gap-1.5 shrink-0 text-xs font-mono ${
                  voiceEnabled
                    ? "bg-emerald-600 hover:bg-emerald-500 text-white animate-pulse"
                    : "border-slate-700 text-slate-300"
                }`}
                title="Toggle Live Microphone"
              >
                {voiceEnabled ? <Mic className="h-3.5 w-3.5" /> : <MicOff className="h-3.5 w-3.5" />}
                <span>{voiceEnabled ? "Mic On" : "Mic Off"}</span>
              </Button>

              <input
                type="text"
                placeholder={
                  voiceEnabled
                    ? "Mic is active — speak clearly, or type here..."
                    : "Type your technical response..."
                }
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={avatarState === "thinking"}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 disabled:opacity-50"
              />

              <Button
                type="submit"
                size="sm"
                disabled={!inputText.trim() || avatarState === "thinking"}
                className="h-9 px-3 gap-1 text-xs bg-cyan-600 hover:bg-cyan-500 text-white shrink-0"
              >
                {avatarState === "thinking" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <>
                    <Send className="h-3 w-3" />
                    <span>Send</span>
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>

        {/* Right / Secondary: Monaco Code Editor */}
        <div
          className={`${
            activeTab === "split"
              ? "col-span-6"
              : activeTab === "code"
              ? "col-span-12"
              : "hidden"
          } flex flex-col h-full overflow-hidden bg-slate-950`}
        >
          <MonacoCodePanel onSubmitCode={handleCodeSubmit} />
        </div>

        {/* Posture & Body Language View */}
        {activeTab === "camera" && (
          <div className="col-span-12 flex items-center justify-center p-8 bg-slate-950">
            <CameraAnalysisPanel onClose={() => setActiveTab("split")} />
          </div>
        )}
      </div>

      {/* 3. Bottom Status Bar */}
      <div className="h-7 bg-slate-900/90 border-t border-slate-800/80 px-4 flex items-center justify-between text-[10px] font-mono text-slate-400 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>MongoDB Atlas Vector Grounding</span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-400">
            <Sparkles className="h-3 w-3" />
            <span>Swappable AI Engine (Active)</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span>UTF-8</span>
          <span>TypeScript 5.x</span>
          <span className="text-slate-500">Click [Monitor View / Desk View] to glide camera</span>
        </div>
      </div>
    </div>
  );
}
