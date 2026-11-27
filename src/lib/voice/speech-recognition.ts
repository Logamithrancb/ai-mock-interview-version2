// Web Speech API interfaces for TypeScript
export interface IWindowWithSpeech extends Window {
  SpeechRecognition?: any;
  webkitSpeechRecognition?: any;
}

export interface SpeechRecognitionCallbacks {
  onTranscript: (transcript: string, isFinal: boolean) => void;
  onError: (error: string) => void;
  onStateChange: (listening: boolean) => void;
  onSpeechStart?: () => void;
}

export class BrowserSpeechRecognizer {
  private recognition: any = null;
  private isListening = false;
  private callbacks: SpeechRecognitionCallbacks;

  constructor(callbacks: SpeechRecognitionCallbacks) {
    this.callbacks = callbacks;
    this.init();
  }

  private init() {
    if (typeof window === "undefined") return;

    const win = window as unknown as IWindowWithSpeech;
    const SpeechRecognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Web Speech Recognition API is not supported in this browser.");
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = "en-US";

    this.recognition.onstart = () => {
      this.isListening = true;
      this.callbacks.onStateChange(true);
    };

    this.recognition.onspeechstart = () => {
      this.callbacks.onSpeechStart?.();
    };

    this.recognition.onresult = (event: any) => {
      let interim = "";
      let final = "";

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }

      const current = final.trim() || interim.trim();
      if (current) {
        this.callbacks.onTranscript(current, Boolean(final));
      }
    };

    this.recognition.onerror = (event: any) => {
      if (event.error === "no-speech") return;
      this.callbacks.onError(event.error);
    };

    this.recognition.onend = () => {
      // Auto-restart if still intended to be listening
      if (this.isListening) {
        try {
          this.recognition.start();
        } catch {
          this.isListening = false;
          this.callbacks.onStateChange(false);
        }
      } else {
        this.callbacks.onStateChange(false);
      }
    };
  }

  public start() {
    if (!this.recognition || this.isListening) return;
    try {
      this.isListening = true;
      this.recognition.start();
    } catch (e) {
      console.error("Failed to start speech recognition:", e);
    }
  }

  public stop() {
    if (!this.recognition || !this.isListening) return;
    this.isListening = false;
    try {
      this.recognition.stop();
    } catch (e) {
      console.error("Failed to stop speech recognition:", e);
    }
  }

  public isSupported(): boolean {
    if (typeof window === "undefined") return false;
    const win = window as unknown as IWindowWithSpeech;
    return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
  }
}
