"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { endInterviewSession } from "@/app/actions/interview";
import { formatDuration } from "@/lib/utils";
import { DeskWorkstationRoom } from "@/components/interview/desk-workstation-room";
import { InterviewScreenOS } from "@/components/interview/interview-screen-os";
import { useVoiceSession } from "@/lib/voice/use-voice-session";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Square,
  Loader2,
  AlertTriangle,
  Monitor,
  Eye,
  Minimize2,
  Maximize2,
} from "lucide-react";

export type AvatarState = "idle" | "listening" | "thinking" | "speaking";

export interface MessageTurn {
  id: string;
  role: "interviewer" | "candidate";
  content: string;
  timestamp: number;
}

interface LiveInterviewRoomProps {
  interviewId: string;
  targetRole: string;
  interviewType: string;
  difficulty: string;
  durationMinutes: number;
  initialTranscript: MessageTurn[];
  totalQuestions: number;
}

export function LiveInterviewRoom({
  interviewId,
  targetRole,
  interviewType,
  difficulty,
  durationMinutes,
  initialTranscript,
  totalQuestions,
}: LiveInterviewRoomProps) {
  const router = useRouter();

  // State
  const [messages, setMessages] = React.useState<MessageTurn[]>(initialTranscript);
  const [avatarState, setAvatarState] = React.useState<AvatarState>("idle");
  const [showEndConfirm, setShowEndConfirm] = React.useState(false);
  const [isEnding, setIsEnding] = React.useState(false);

  // 3D Workstation Perspective (Henry Heffernan style)
  const [viewMode, setViewMode] = React.useState<"desk" | "monitor">("desk");
  const [renderMode, setRenderMode] = React.useState<"3d" | "2d">("3d");

  // Feature Panels State
  const [voiceEnabled, setVoiceEnabled] = React.useState(false);

  // Timer
  const [secondsRemaining, setSecondsRemaining] = React.useState(durationMinutes * 60);

  // Voice Session Hook
  const {
    audioAmplitude,
    speakText,
    stopSpeaking,
    startListening,
    stopListening,
  } = useVoiceSession({
    enabled: voiceEnabled,
    onUserSpoke: (transcript) => {
      handleSendMessage(transcript);
    },
    onInterrupted: () => {
      setAvatarState("listening");
    },
  });

  // Countdown timer effect
  React.useEffect(() => {
    if (secondsRemaining <= 0) return;
    const interval = setInterval(() => {
      setSecondsRemaining((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsRemaining]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || avatarState === "thinking" || avatarState === "speaking") return;

    // Add candidate message to local state
    const candidateTurn: MessageTurn = {
      id: `cand_${Date.now()}`,
      role: "candidate",
      content: text,
      timestamp: durationMinutes * 60 - secondsRemaining,
    };

    setMessages((prev) => [...prev, candidateTurn]);
    setAvatarState("thinking");

    try {
      const response = await fetch(`/api/interview/${interviewId}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!response.ok) {
        throw new Error("Failed to reach interviewer endpoint");
      }

      setAvatarState("speaking");

      const aiTurnId = `ai_${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: aiTurnId,
          role: "interviewer",
          content: "",
          timestamp: durationMinutes * 60 - secondsRemaining,
        },
      ]);

      if (!response.body) {
        const textResult = await response.text();
        setMessages((prev) =>
          prev.map((m) => (m.id === aiTurnId ? { ...m, content: textResult } : m))
        );
        if (voiceEnabled) {
          speakText(textResult, () => setAvatarState("idle"));
        } else {
          setAvatarState("idle");
        }
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;
        setMessages((prev) =>
          prev.map((m) => (m.id === aiTurnId ? { ...m, content: accumulated } : m))
        );
      }

      // Voice synthesis for AI response
      if (voiceEnabled && accumulated) {
        speakText(accumulated, () => setAvatarState("idle"));
      } else {
        setAvatarState("idle");
      }
    } catch (error) {
      console.error("Chat error:", error);
      setAvatarState("idle");
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: "interviewer",
          content: "I apologize, my audio connection fluctuated for a moment. Could you elaborate on your last point?",
          timestamp: durationMinutes * 60 - secondsRemaining,
        },
      ]);
    }
  };

  const handleToggleVoice = () => {
    if (voiceEnabled) {
      stopSpeaking();
      stopListening();
      setVoiceEnabled(false);
    } else {
      setVoiceEnabled(true);
      startListening();
    }
  };

  const handleEndSession = async () => {
    setIsEnding(true);
    stopSpeaking();
    await endInterviewSession(interviewId);
    router.push(`/interview/${interviewId}/report`);
  };

  const currentQuestionIndex = Math.min(
    messages.filter((m) => m.role === "interviewer").length,
    totalQuestions
  );

  // The OS Screen component rendered either inside the 3D monitor or 2D full screen
  const screenContent = (
    <InterviewScreenOS
      interviewId={interviewId}
      targetRole={targetRole}
      interviewType={interviewType}
      difficulty={difficulty}
      durationMinutes={durationMinutes}
      secondsRemaining={secondsRemaining}
      messages={messages}
      avatarState={avatarState}
      voiceEnabled={voiceEnabled}
      onToggleVoice={handleToggleVoice}
      onSendMessage={handleSendMessage}
      onEndSession={() => setShowEndConfirm(true)}
    />
  );

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)] overflow-hidden bg-slate-950">
      {/* Floating Perspective Switcher HUD (Docked at top-left to eliminate center monitor collisions) */}
      <div className="absolute top-3 left-4 sm:left-6 z-40 flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-xl px-2.5 py-1.5 rounded-full border border-slate-700/80 shadow-2xl">
        {renderMode === "3d" && (
          <>
            <button
              onClick={() => setViewMode("desk")}
              className={`px-3 py-1 rounded-full text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                viewMode === "desk"
                  ? "bg-cyan-500 text-slate-950 shadow-md font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Desk View</span>
            </button>

            <button
              onClick={() => setViewMode("monitor")}
              className={`px-3 py-1 rounded-full text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                viewMode === "monitor"
                  ? "bg-cyan-500 text-slate-950 shadow-md font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>Monitor Focus</span>
            </button>

            <div className="h-3.5 w-px bg-slate-700/80 mx-1" />
          </>
        )}

        <button
          onClick={() => setRenderMode((prev) => (prev === "3d" ? "2d" : "3d"))}
          className="px-2.5 py-1 rounded-full text-xs font-mono text-slate-400 hover:text-white transition-colors flex items-center gap-1"
          title="Toggle 3D Immersion / Flat 2D Mode"
        >
          {renderMode === "3d" ? (
            <>
              <Minimize2 className="h-3 w-3" />
              <span>2D Flat</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3 w-3" />
              <span>3D Room</span>
            </>
          )}
        </button>
      </div>

      {/* Main View Area: Desk Workstation vs Flat 2D Mode */}
      {renderMode === "3d" ? (
        <DeskWorkstationRoom
          avatarState={avatarState}
          amplitude={audioAmplitude}
          viewMode={viewMode}
          onToggleViewMode={setViewMode}
          screenContent={screenContent}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center p-4 bg-slate-950 overflow-auto">
          <div className="max-w-7xl w-full h-[calc(100vh-6rem)]">{screenContent}</div>
        </div>
      )}

      {/* Confirmation Modal to End Interview */}
      {showEndConfirm && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <Card className="max-w-md w-full bg-slate-900 border-slate-700 shadow-2xl p-6 space-y-4 text-slate-100">
            <div className="flex items-center gap-3 text-rose-400">
              <div className="h-10 w-10 rounded-full bg-rose-500/10 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-base">End Interview Session?</h3>
                <p className="text-xs text-slate-400">
                  Your interview will conclude and proceed to structured diagnostic scoring.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-950 text-xs text-slate-400 space-y-1 font-mono border border-slate-800">
              <p>• Role: {targetRole} ({interviewType})</p>
              <p>• Questions completed: {currentQuestionIndex} / {totalQuestions}</p>
              <p>• Time completed: {formatDuration(durationMinutes * 60 - secondsRemaining)}</p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowEndConfirm(false)}
                disabled={isEnding}
                className="border-slate-700 text-slate-300"
              >
                Resume Interview
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleEndSession}
                disabled={isEnding}
                className="gap-2 bg-rose-600 hover:bg-rose-500"
              >
                {isEnding ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Generating Report...
                  </>
                ) : (
                  <>
                    <Square className="h-3 w-3 fill-current" />
                    End & View Report
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
