"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, RefreshCw, Share2, Shuffle, Square } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import type { SpeakContent } from "@/content/types";
import { cn } from "@/lib/utils";
import { scoreSpeech, type Scorecard } from "./scoring";

// Minimal typing for the Web Speech API (not in TypeScript's DOM library).
type RecognitionResultList = ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { resultIndex: number; results: RecognitionResultList }) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type RecognitionConstructor = new () => Recognition;

function getRecognition(): RecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

type Phase = "idle" | "ready" | "recording" | "scoring" | "done" | "error";

function pickTopic(topics: string[], current: string | null) {
  const options = topics.filter((topic) => topic !== current);
  return options[Math.floor(Math.random() * options.length)];
}

export function SpeakerBooth({ content, communityUrl }: { content: SpeakContent; communityUrl: string }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [topic, setTopic] = useState<string | null>(null);
  const [remaining, setRemaining] = useState(content.seconds);
  const [liveText, setLiveText] = useState("");
  const [result, setResult] = useState<Scorecard | null>(null);
  const [canTranscribe, setCanTranscribe] = useState(true);
  const [error, setError] = useState("");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const frameRef = useRef(0);
  const timerRef = useRef(0);
  const recognitionRef = useRef<Recognition | null>(null);
  const finalTextRef = useRef("");
  const recordingRef = useRef(false);
  const startedAtRef = useRef(0);

  const cleanup = useCallback(() => {
    recordingRef.current = false;
    window.clearInterval(timerRef.current);
    cancelAnimationFrame(frameRef.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    audioRef.current?.close().catch(() => {});
    audioRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      cleanup();
    };
  }, [cleanup]);

  function newTopic() {
    setTopic((current) => pickTopic(content.topics, current));
    setResult(null);
    setLiveText("");
    setRemaining(content.seconds);
    setPhase("ready");
  }

  function drawLevels(analyser: AnalyserNode) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const data = new Uint8Array(analyser.frequencyBinCount);
    const color = getComputedStyle(canvas).color;
    const bars = 40;
    const render = () => {
      analyser.getByteFrequencyData(data);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;
      const gap = 4;
      const width = (canvas.width - gap * (bars - 1)) / bars;
      for (let i = 0; i < bars; i++) {
        const value = data[Math.floor((i / bars) * data.length * 0.6)] / 255;
        const height = Math.max(4, value * canvas.height);
        ctx.fillRect(i * (width + gap), (canvas.height - height) / 2, width, height);
      }
      frameRef.current = requestAnimationFrame(render);
    };
    render();
  }

  function finish() {
    if (!recordingRef.current) return;
    const spoken = Math.min(content.seconds, (performance.now() - startedAtRef.current) / 1000);
    cleanup();
    setPhase("scoring");
    const recognition = recognitionRef.current;
    const compute = () => {
      setResult(scoreSpeech(finalTextRef.current, topic ?? "", spoken, content.fillerWords));
      setPhase("done");
    };
    if (recognition) {
      // Wait briefly for the last words to arrive before scoring.
      recognition.stop();
      window.setTimeout(() => {
        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
          compute();
        }
      }, 1500);
      recognition.onend = () => {
        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
          compute();
        }
      };
    } else {
      compute();
    }
  }

  async function start() {
    setError("");
    finalTextRef.current = "";
    setLiveText("");
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const audio = new AudioContext();
      audioRef.current = audio;
      const analyser = audio.createAnalyser();
      analyser.fftSize = 256;
      audio.createMediaStreamSource(stream).connect(analyser);
      drawLevels(analyser);
    } catch {
      setError("We could not use your microphone. Check that this site is allowed to use it, then try again.");
      setPhase("error");
      cleanup();
      return;
    }

    const RecognitionImpl = getRecognition();
    setCanTranscribe(Boolean(RecognitionImpl));
    if (RecognitionImpl) {
      const recognition = new RecognitionImpl();
      recognition.lang = "en-IN";
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.onresult = (event) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i];
          if (piece.isFinal) finalTextRef.current += `${piece[0].transcript} `;
          else interim += piece[0].transcript;
        }
        setLiveText(`${finalTextRef.current}${interim}`);
      };
      recognition.onerror = (event) => {
        if (event.error === "not-allowed" || event.error === "service-not-allowed") setCanTranscribe(false);
      };
      // Some browsers stop listening after a pause; restart while the timer is running.
      recognition.onend = () => {
        if (recordingRef.current) {
          try {
            recognition.start();
          } catch {
            /* already restarting */
          }
        }
      };
      recognitionRef.current = recognition;
      try {
        recognition.start();
      } catch {
        setCanTranscribe(false);
      }
    }

    recordingRef.current = true;
    startedAtRef.current = performance.now();
    setRemaining(content.seconds);
    setPhase("recording");
    timerRef.current = window.setInterval(() => {
      const left = Math.max(0, content.seconds - Math.floor((performance.now() - startedAtRef.current) / 1000));
      setRemaining(left);
      if (left === 0) finish();
    }, 250);
  }

  const shareText =
    result && topic
      ? `I scored ${result.fluency}/100 on the InteractUp 30-second speaker booth. My topic: "${topic}". Try it: ${typeof window !== "undefined" ? window.location.origin : ""}/speak`
      : "";

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
        <p className="text-sm font-medium text-muted-foreground">Your topic</p>
        <p className="mt-2 min-h-16 font-heading text-2xl font-bold text-balance sm:text-3xl" aria-live="polite">
          {topic ?? "Press the button to get a surprise topic"}
        </p>

        <div className="mt-6 flex items-center gap-4">
          {/* The timer as a small dial: ticks for each second, a coral arc that empties as time runs out */}
          <div className="relative grid size-24 shrink-0 place-items-center" role="timer" aria-label={`${remaining} seconds left`}>
            <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full -rotate-90">
              {Array.from({ length: content.seconds }, (_, i) => {
                const a = (i / content.seconds) * Math.PI * 2;
                return (
                  <line
                    key={i}
                    x1={50 + Math.cos(a) * 47}
                    y1={50 + Math.sin(a) * 47}
                    x2={50 + Math.cos(a) * (i % 5 === 0 ? 41 : 44)}
                    y2={50 + Math.sin(a) * (i % 5 === 0 ? 41 : 44)}
                    className={i < content.seconds - remaining ? "stroke-border" : "stroke-foreground/50"}
                    strokeWidth={i % 5 === 0 ? 2 : 1}
                  />
                );
              })}
              <circle
                cx={50}
                cy={50}
                r={36}
                fill="none"
                className="stroke-primary transition-[stroke-dashoffset] duration-300 ease-linear"
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 36}
                strokeDashoffset={2 * Math.PI * 36 * (1 - remaining / content.seconds)}
              />
            </svg>
            <span className={cn("font-heading text-3xl font-semibold tabular-nums", phase === "recording" && "text-primary")}>{remaining}</span>
          </div>
          <canvas ref={canvasRef} width={600} height={80} className="h-20 w-full min-w-0 text-primary" aria-hidden />
        </div>

        {phase === "recording" && canTranscribe && (
          <p className="mt-4 line-clamp-3 min-h-12 text-sm text-muted-foreground">{liveText || "Listening..."}</p>
        )}
        {phase === "recording" && !canTranscribe && (
          <p className="mt-4 text-sm text-muted-foreground">Your browser cannot turn speech into text, so you get the timer only. Keep going!</p>
        )}
        {phase === "error" && (
          <p role="alert" className="mt-4 text-sm font-medium text-destructive">
            {error}
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {(phase === "idle" || phase === "error") && (
            <Button size="lg" className="h-12 rounded-full px-6 text-base" onClick={newTopic}>
              <Shuffle data-icon="inline-start" aria-hidden /> Get my topic
            </Button>
          )}
          {phase === "ready" && (
            <>
              <Button size="lg" className="h-12 rounded-full px-6 text-base" onClick={start}>
                <Mic data-icon="inline-start" aria-hidden /> Start speaking
              </Button>
              <Button variant="outline" size="lg" className="h-12 rounded-full px-5 text-base" onClick={newTopic}>
                <Shuffle data-icon="inline-start" aria-hidden /> Different topic
              </Button>
            </>
          )}
          {phase === "recording" && (
            <Button variant="outline" size="lg" className="h-12 rounded-full px-6 text-base" onClick={finish}>
              <Square data-icon="inline-start" aria-hidden /> Stop early
            </Button>
          )}
          {phase === "scoring" && <p className="text-sm text-muted-foreground">Working out your scorecard...</p>}
          {phase === "done" && (
            <Button size="lg" className="h-12 rounded-full px-6 text-base" onClick={newTopic}>
              <RefreshCw data-icon="inline-start" aria-hidden /> Try another topic
            </Button>
          )}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Your browser turns speech into text (Chrome uses Google&apos;s speech service). We never record or keep your audio.
        </p>
      </div>

      <div className="rounded-3xl bg-foreground p-6 text-background sm:p-8" aria-live="polite">
        <h2 className="text-xl font-bold">Your scorecard</h2>
        {phase === "done" && result && canTranscribe ? (
          <>
            <dl className="mt-5 grid grid-cols-2 gap-3">
              {[
                { label: "Fluency", value: `${result.fluency}`, unit: "/100" },
                { label: "Topic match", value: `${result.topicMatch}`, unit: "/100" },
                { label: "Pace", value: `${result.wpm}`, unit: "words/min" },
                { label: "Filler words", value: `${result.fillerTotal}`, unit: result.fillers.length ? result.fillers.slice(0, 2).map((f) => `"${f.word}"`).join(", ") : "none heard" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col rounded-2xl bg-background/10 p-4">
                  <dt className="text-sm text-background/75">{item.label}</dt>
                  <dd className="order-first font-heading text-3xl font-bold">{item.value}</dd>
                  <dd className="text-xs text-background/70">{item.unit}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-background/70">
              A rough guide from {result.words} words heard. Speech-to-text can miss quiet words and some ums.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "h-11 rounded-full px-5")}
              >
                <Share2 data-icon="inline-start" aria-hidden /> Share on WhatsApp
              </a>
            </div>
          </>
        ) : (
          <div className="mt-4">
            <p className="text-background/75">
              {phase === "done" ? "Nice work. Here is how to make the next 30 seconds even better:" : "After 30 seconds you will see your fluency, topic match, pace and filler words."}
            </p>
            <ul className="mt-4 grid gap-3">
              {content.tips.map((tip) => (
                <li key={tip} className="rounded-2xl bg-background/10 p-4 text-sm">
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}
        <a href={communityUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">
          Practise with others in the speaking group
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
