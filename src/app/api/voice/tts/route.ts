import { NextRequest, NextResponse } from "next/server";
import { sanitizeTextForSpeech } from "@/lib/voice/speech-synthesis";

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;
    if (!apiKey) {
      // Fallback signal instructing client to use browser Web Speech Synthesis
      return NextResponse.json({ fallback: true, message: "Using native Web Speech Synthesis" });
    }

    const cleanText = sanitizeTextForSpeech(text);
    const voiceId = "21m00Tcm4TlvDq8ikWAM"; // Rachel / Senior Professional Voice

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/stream`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": apiKey,
        },
        body: JSON.stringify({
          text: cleanText,
          model_id: "eleven_monolingual_v1",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
          },
        }),
      }
    );

    if (!response.ok) {
      return NextResponse.json({ fallback: true }, { status: 200 });
    }

    // Stream audio buffer back to client
    const audioData = await response.arrayBuffer();
    return new Response(audioData, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": audioData.byteLength.toString(),
      },
    });
  } catch (error) {
    console.warn("ElevenLabs TTS error, requesting client fallback:", error);
    return NextResponse.json({ fallback: true });
  }
}
