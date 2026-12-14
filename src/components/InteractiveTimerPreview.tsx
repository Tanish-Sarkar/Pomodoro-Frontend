import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { APP_BUILTIN_BACKGROUNDS } from "@/data/pomodoroData";
import { playBlipSound, playPowerUpSound } from "@/lib/sound";
import { Minus, Play, Pause, RotateCcw, Settings, History, X } from "lucide-react";

interface InteractiveTimerPreviewProps {
  muted: boolean;
  onSessionComplete: () => void;
}

type Mode = "FOCUS" | "TIMER";
type Phase = "FOCUS" | "BREAK" | "TIMER";
type SubView = "main" | "set" | "log";

export function InteractiveTimerPreview({
  muted,
  onSessionComplete,
}: InteractiveTimerPreviewProps) {
  const [appBgIdx, setAppBgIdx] = useState(0);
  const [compact, setCompact] = useState(false);
  const [mode, setMode] = useState<Mode>("FOCUS");
  const [phase, setPhase] = useState<Phase>("FOCUS");
  const [subView, setSubView] = useState<SubView>("main");

  const [focusMins, setFocusMins] = useState(25);
  const [breakMins, setBreakMins] = useState(5);
  const [timerMins, setTimerMins] = useState(15);

  const [draftFocus, setDraftFocus] = useState("25");
  const [draftBreak, setDraftBreak] = useState("5");
  const [draftTimer, setDraftTimer] = useState("15");

  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const [logs, setLogs] = useState<string[]>([
    "FOCUS · 25m · Completed",
    "BREAK · 5m · Completed",
    "FOCUS · 25m · Completed",
  ]);

  const shellRef = useRef<HTMLDivElement>(null);
  const subViewRef = useRef<HTMLDivElement>(null);
  const digitsRef = useRef<HTMLButtonElement>(null);
  const hasMounted = useRef(false);

  // Playful GSAP pop when morphing between Compact Pill and Expanded Panel
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    if (!shellRef.current) return;
    gsap.fromTo(
      shellRef.current,
      { scale: 0.92, y: 8, opacity: 0.85 },
      { scale: 1, y: 0, opacity: 1, duration: 0.42, ease: "back.out(1.7)" }
    );
  }, [compact]);

  // Crisp GSAP entrance when switching between timer, settings, and log views
  useEffect(() => {
    if (!subViewRef.current) return;
    gsap.fromTo(
      subViewRef.current,
      { y: 10, opacity: 0, scale: 0.97 },
      { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: "power2.out" }
    );
  }, [subView]);

  const totalSeconds =
    phase === "FOCUS"
      ? focusMins * 60
      : phase === "BREAK"
      ? breakMins * 60
      : timerMins * 60;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          playPowerUpSound(muted);
          onSessionComplete();
          const label = `${phase} · ${Math.round(totalSeconds / 60)}m · Completed`;
          setLogs((l) => [label, ...l].slice(0, 5));

          if (mode === "FOCUS") {
            const nextPhase: Phase = phase === "FOCUS" ? "BREAK" : "FOCUS";
            setPhase(nextPhase);
            return (nextPhase === "FOCUS" ? focusMins : breakMins) * 60;
          } else {
            setRunning(false);
            return timerMins * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase, mode, focusMins, breakMins, timerMins, totalSeconds, muted, onSessionComplete]);

  const switchMode = (nextMode: Mode) => {
    playBlipSound(muted);
    setRunning(false);
    setMode(nextMode);
    if (nextMode === "FOCUS") {
      setPhase("FOCUS");
      setSecondsLeft(focusMins * 60);
    } else {
      setPhase("TIMER");
      setSecondsLeft(timerMins * 60);
    }
    setSubView("main");
  };

  const handleStartPause = () => {
    playBlipSound(muted);
    setRunning((r) => !r);
    if (digitsRef.current) {
      gsap.fromTo(
        digitsRef.current,
        { scale: 1.07 },
        { scale: 1, duration: 0.35, ease: "elastic.out(1, 0.5)" }
      );
    }
  };

  const handleReset = () => {
    playBlipSound(muted);
    setRunning(false);
    setSecondsLeft(totalSeconds);
    if (digitsRef.current) {
      gsap.fromTo(
        digitsRef.current,
        { rotation: -2, scale: 0.94 },
        { rotation: 0, scale: 1, duration: 0.4, ease: "back.out(2)" }
      );
    }
  };

  const handleSaveSettings = () => {
    const f = Math.min(1440, Math.max(1, parseInt(draftFocus, 10) || 25));
    const b = Math.min(1440, Math.max(1, parseInt(draftBreak, 10) || 5));
    const t = Math.min(1440, Math.max(1, parseInt(draftTimer, 10) || 15));
    setFocusMins(f);
    setBreakMins(b);
    setTimerMins(t);
    setRunning(false);
    setSecondsLeft((phase === "FOCUS" ? f : phase === "BREAK" ? b : t) * 60);
    setSubView("main");
    playPowerUpSound(muted);
  };

  useEffect(() => {
    const bgTimer = window.setInterval(() => {
      setAppBgIdx((prev) => (prev + 1) % APP_BUILTIN_BACKGROUNDS.length);
    }, 6000);
    return () => window.clearInterval(bgTimer);
  }, []);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  const progress = totalSeconds > 0 ? secondsLeft / totalSeconds : 1;

  if (compact) {
    return (
      <div ref={shellRef} className="flex flex-col items-center gap-3">
        <div
          onClick={() => {
            playBlipSound(muted);
            setCompact(false);
          }}
          className="group relative flex items-center gap-3 rounded-full border-2 border-white/25 bg-[#161824]/90 px-4 py-2.5 shadow-2xl backdrop-blur-xl cursor-pointer hover:border-[#f7c844] transition-all"
        >
          {/* Shrinking Circular Progress Ring */}
          <svg className="h-7 w-7 -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="4"
            />
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke={phase === "BREAK" ? "#4ade80" : "#f7c844"}
              strokeWidth="4"
              strokeDasharray={87.96}
              strokeDashoffset={87.96 * (1 - progress)}
              strokeLinecap="round"
            />
          </svg>
          <span className="font-retro text-3xl leading-none tracking-wider text-white">
            {formatted}
          </span>
          <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-pixel text-[8px] text-[#f7c844]">
            {phase}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStartPause();
            }}
            className="ml-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#f7c844] text-[#16141c] hover:scale-105 transition cursor-pointer"
            title={running ? "Pause" : "Start"}
          >
            {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 ml-0.5" />}
          </button>
          <span
            onClick={(e) => {
              e.stopPropagation();
              setCompact(false);
            }}
            className="text-white/40 hover:text-white"
            title="Expand"
          >
            <X className="h-3.5 w-3.5" />
          </span>
        </div>
        <p className="text-xs text-white/70 font-medium">
          Compact Pill Mode · Click pill to expand controls
        </p>
      </div>
    );
  }

  return (
    <div
      ref={shellRef}
      className="relative mx-auto w-full max-w-[440px] overflow-hidden rounded-3xl border-2 border-white/25 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
    >
      {/* Live Illustrated Panel Background (from actual desktop app assets) */}
      {APP_BUILTIN_BACKGROUNDS.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`Little Pomodoro built-in scenery ${i + 1}`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            i === appBgIdx ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0e15]/45 via-[#0d0e15]/35 to-[#0d0e15]/80" />

      {/* Panel Content */}
      <div className="relative z-10 flex flex-col justify-between p-5 min-h-[300px]">
        {/* Top Bar: Mode Tabs + Collapse */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 rounded-xl bg-black/45 p-1 border border-white/15">
            {(["FOCUS", "TIMER"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => switchMode(m)}
                className={`px-3 py-1 rounded-lg font-pixel text-[9px] transition cursor-pointer ${
                  mode === m
                    ? "bg-[#f7c844] text-[#16141c] shadow-[0_2px_0_#16141c]"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                playBlipSound(muted);
                setSubView(subView === "set" ? "main" : "set");
              }}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1 font-pixel text-[9px] border transition cursor-pointer ${
                subView === "set"
                  ? "bg-white text-[#16141c] border-white"
                  : "bg-black/45 text-white/85 border-white/15 hover:bg-black/65"
              }`}
            >
              <Settings className="h-3 w-3" /> SET
            </button>
            <button
              onClick={() => {
                playBlipSound(muted);
                setSubView(subView === "log" ? "main" : "log");
              }}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1 font-pixel text-[9px] border transition cursor-pointer ${
                subView === "log"
                  ? "bg-white text-[#16141c] border-white"
                  : "bg-black/45 text-white/85 border-white/15 hover:bg-black/65"
              }`}
            >
              <History className="h-3 w-3" /> LOG
            </button>
            <button
              onClick={() => {
                playBlipSound(muted);
                setCompact(true);
              }}
              title="Collapse to Compact Pill"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/45 border border-white/15 text-white/85 hover:bg-white/20 transition cursor-pointer"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Center Body */}
        <div ref={subViewRef}>
          {subView === "main" && (
            <div className="my-5 flex flex-col items-center text-center">
              <span className="mb-1 rounded-full bg-black/45 px-3 py-0.5 font-pixel text-[9px] tracking-widest text-[#f7c844] border border-white/15">
                {phase} SESSION
              </span>
              <button
                ref={digitsRef}
                onClick={() => {
                  playBlipSound(muted);
                  setCompact(true);
                }}
                title="Click timer to collapse to compact pill"
                className="font-retro text-7xl sm:text-8xl leading-none tracking-wider text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] hover:scale-[1.02] transition-transform cursor-pointer"
              >
                {formatted}
              </button>
            </div>
          )}

          {subView === "set" && (
            <div className="my-4 rounded-2xl bg-black/65 p-4 border border-white/15 backdrop-blur-md">
              <div className="grid grid-cols-3 gap-3 mb-3">
                {[
                  { label: "FOCUS (m)", val: draftFocus, set: setDraftFocus },
                  { label: "BREAK (m)", val: draftBreak, set: setDraftBreak },
                  { label: "TIMER (m)", val: draftTimer, set: setDraftTimer },
                ].map((item) => (
                  <label key={item.label} className="flex flex-col gap-1 text-left">
                    <span className="font-pixel text-[8px] text-white/70">
                      {item.label}
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={1440}
                      value={item.val}
                      onChange={(e) => item.set(e.target.value)}
                      className="w-full rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 font-retro text-2xl text-white focus:border-[#f7c844] focus:outline-none"
                    />
                  </label>
                ))}
              </div>
              <button
                onClick={handleSaveSettings}
                className="w-full pixel-btn rounded-xl bg-[#4ade80] py-2 font-pixel text-[10px] text-[#16141c] cursor-pointer"
              >
                SAVE SETTINGS
              </button>
            </div>
          )}

          {subView === "log" && (
            <div className="my-4 rounded-2xl bg-black/65 p-4 border border-white/15 backdrop-blur-md">
              <p className="font-pixel text-[9px] text-[#f7c844] mb-2">
                RECENT COMPLETED PERIODS
              </p>
              <ul className="space-y-1.5 text-left">
                {logs.map((entry, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-1.5 text-xs text-white/85 border border-white/10"
                  >
                    <span>{entry}</span>
                    <span className="font-pixel text-[8px] text-emerald-400">✓</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Bottom Controls */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={handleStartPause}
            className={`pixel-btn flex items-center gap-2 rounded-xl px-6 py-2.5 font-pixel text-[11px] cursor-pointer ${
              running
                ? "bg-[#fb7185] text-[#16141c]"
                : "bg-[#f7c844] text-[#16141c]"
            }`}
          >
            {running ? (
              <>
                <Pause className="h-3.5 w-3.5" /> PAUSE
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> START
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="pixel-btn flex items-center gap-1.5 rounded-xl bg-white/90 px-4 py-2.5 font-pixel text-[10px] text-[#16141c] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> RESET
          </button>
        </div>
      </div>
    </div>
  );
}
