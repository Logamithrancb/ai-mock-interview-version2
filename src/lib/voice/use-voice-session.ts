"use client";

import * as React from "react";
import { BrowserSpeechRecognizer } from "@/lib/voice/speech-recognition";
import { BrowserSpeechSynthesizer } from "@/lib/voice/speech-synthesis";

interface UseVoiceSessionOptions {
  onUserSpoke: (transcript: string) => void;
  onInterrupted: () => void;
  enabled: boolean;
}

export function useVoiceSession({
  onUserSpoke,
  onInterrupted,
  enabled,
}: UseVoiceSessionOptions) {
  const [isListening, setIsListening] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [interimTranscript, setInterimTranscript] = React.useState("");
  const [audioAmplitude, setAudioAmplitude] = React.useState(0);

  const recognizerRef = React.useRef<BrowserSpeechRecognizer | null>(null);
  const synthRef = React.useRef<BrowserSpeechSynthesizer | null>(null);
  const amplitudeIntervalRef = React.useRef<NodeJS.Timeout | null>(null);

  // Initialize synthesizer
  React.useEffect(() => {
    synthRef.current = new BrowserSpeechSynthesizer();
    return () => {
      synthRef.current?.stop();
    };
  }, []);

  // Initialize speech recognizer
  React.useEffect(() => {
    if (!enabled) {
      recognizerRef.current?.stop();
      return;
    }

    recognizerRef.current = new BrowserSpeechRecognizer({
      onTranscript: (text, isFinal) => {
        setInterimTranscript(text);
        if (isFinal) {
          setInterimTranscript("");
          onUserSpoke(text);
        }
      },
      onError: (err) => {
        console.warn("Speech recognition notice:", err);
      },
      onStateChange: (listening) => {
        setIsListening(listening);
      },
      onSpeechStart: () => {
        // Interruption handling: If avatar is speaking when user starts talking, abort!
        if (synthRef.current?.isCurrentlySpeaking()) {
          synthRef.current.stop();
          setIsSpeaking(false);
          setAudioAmplitude(0);
          onInterrupted();
        }
      },
    });

    return () => {
      recognizerRef.current?.stop();
    };
  }, [enabled, onUserSpoke, onInterrupted]);

  // Speak text with simulated/analyzed audio amplitude
  const speakText = React.useCallback((text: string, onEnd?: () => void) => {
    if (!synthRef.current) return;

    synthRef.current.speak(text, {
      onStart: () => {
        setIsSpeaking(true);

        // Amplitude oscillation simulation for procedural avatar lip-sync
        if (amplitudeIntervalRef.current) clearInterval(amplitudeIntervalRef.current);
        amplitudeIntervalRef.current = setInterval(() => {
          // Fluctuates between 0.3 and 1.0 during active speech
          const amp = 0.35 + Math.random() * 0.65;
          setAudioAmplitude(amp);
        }, 80);
      },
      onEnd: () => {
        setIsSpeaking(false);
        setAudioAmplitude(0);
        if (amplitudeIntervalRef.current) clearInterval(amplitudeIntervalRef.current);
        onEnd?.();
      },
      onError: () => {
        setIsSpeaking(false);
        setAudioAmplitude(0);
        if (amplitudeIntervalRef.current) clearInterval(amplitudeIntervalRef.current);
        onEnd?.();
      },
    });
  }, []);

  const stopSpeaking = React.useCallback(() => {
    synthRef.current?.stop();
    setIsSpeaking(false);
    setAudioAmplitude(0);
    if (amplitudeIntervalRef.current) clearInterval(amplitudeIntervalRef.current);
  }, []);

  const startListening = React.useCallback(() => {
    recognizerRef.current?.start();
  }, []);

  const stopListening = React.useCallback(() => {
    recognizerRef.current?.stop();
  }, []);

  return {
    isListening,
    isSpeaking,
    interimTranscript,
    audioAmplitude,
    speakText,
    stopSpeaking,
    startListening,
    stopListening,
    isSupported: Boolean(synthRef.current?.isSupported()),
  };
}
