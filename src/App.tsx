import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  APP_FEATURES,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
  SCENE_BACKGROUNDS,
} from "@/data/pomodoroData";
import { playCoinSound, playPowerUpSound } from "@/lib/sound";
import { BackgroundCycler } from "@/components/BackgroundCycler";
import { Navbar } from "@/components/Navbar";
import { InteractiveTimerPreview } from "@/components/InteractiveTimerPreview";
import { DownloadSection } from "@/components/DownloadSection";
import { MysteryBlock, PixelTomatoMascot } from "@/components/PixelSprites";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowDown,
  Bell,
  Clock,
  Download,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeScene, setActiveScene] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [coins, setCoins] = useState(3);
  const [muted, setMuted] = useState(false);

  const mainRef = useRef<HTMLDivElement>(null);

  // Smoothly cycle through all 6 Lo-Fi backgrounds
  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setActiveScene((prev) => (prev + 1) % SCENE_BACKGROUNDS.length);
    }, 8500);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  // GSAP entrance & ScrollTrigger story reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.from(section, {
          y: 44,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".stagger-card").forEach((card, idx) => {
        gsap.from(card, {
          y: 30,
          opacity: 0,
          duration: 0.65,
          delay: (idx % 4) * 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const handleCoinHit = () => {
    playCoinSound(muted);
    setCoins((c) => c + 1);
  };

  const handleSessionComplete = () => {
    setCoins((c) => c + 5);
  };

  const currentScene = SCENE_BACKGROUNDS[activeScene];

  return (
    <div ref={mainRef} id="top" className="relative min-h-[380vh] text-[#f5f0e6]">
      {/* 6-Scene Smoothly Cycling Lo-Fi Background */}
      <BackgroundCycler
        activeIndex={activeScene}
        onSelectScene={(idx) => {
          setActiveScene(idx);
          playCoinSound(muted);
        }}
        autoCycle={autoCycle}
        onToggleAutoCycle={() => setAutoCycle((a) => !a)}
      />

      {/* Sticky Mario-HUD Navbar */}
      <Navbar
        coins={coins}
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
        worldCode={currentScene.world}
      />

      <main className="relative z-10">
        {/* ============================================================ */}
        {/* WORLD 1-1: HERO & PLAYABLE COMPACT/EXPANDED PREVIEW (~100vh) */}
        {/* ============================================================ */}
        <section className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-28 pb-16 sm:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Broad GitHub / Download CTAs */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="hero-stagger flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Badge variant="pixel">WORLD {currentScene.world} · OPEN SOURCE</Badge>
                <Badge variant="glass">Win64 · macOS ARM64 · Linux x64</Badge>
              </div>

              <h1 className="hero-stagger text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
                A small focus timer for a{" "}
                <span className="text-[#f7c844]">little more breathing room.</span>
              </h1>

              <p className="hero-stagger text-base sm:text-lg text-white/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                <strong>Little Pomodoro</strong> is a quiet, always-on-top desktop
                companion with configurable Pomodoro sessions, a one-off countdown
                timer, and cozy illustrated scenery that cross-fades while you work.
              </p>

              {/* Primary Broad Download + GitHub + Interactive ? Block */}
              <div className="hero-stagger flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <a href={GITHUB_RELEASES_URL} target="_blank" rel="noreferrer">
                  <Button variant="pixel" size="lg">
                    <Download className="h-5 w-5" />
                    Download Free
                  </Button>
                </a>

                <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
                  <Button variant="glass" size="lg">
                    <Github className="h-5 w-5" />
                    View on GitHub
                    <ExternalLink className="h-4 w-4 opacity-70" />
                  </Button>
                </a>

                <div className="flex items-center gap-2.5 pl-1">
                  <MysteryBlock onHit={handleCoinHit} />
                  <span className="text-xs text-white/65 hidden sm:inline">
                    Hit for +1 Coin!
                  </span>
                </div>
              </div>

              {/* Quick Scene Indicator */}
              <div className="hero-stagger pt-2 flex items-center justify-center lg:justify-start gap-2 text-xs text-white/65">
                <Sparkles className="h-3.5 w-3.5 text-[#f7c844]" />
                <span>
                  Now playing backdrop:{" "}
                  <strong className="text-white">{currentScene.title}</strong> —{" "}
                  {currentScene.vibe}
                </span>
              </div>
            </div>

            {/* Right: Live Interactive Little Pomodoro Widget */}
            <div className="lg:col-span-6 hero-stagger">
              <div className="mb-3 flex items-center justify-center gap-2">
                <span className="font-pixel text-[9px] text-[#f7c844] tracking-wider">
                  LIVE INTERACTIVE DEMO · TRY CLICKING START OR COLLAPSE (−)
                </span>
              </div>
              <InteractiveTimerPreview
                muted={muted}
                onSessionComplete={handleSessionComplete}
              />
            </div>
          </div>

          <a
            href="#story"
            className="mt-12 inline-flex flex-col items-center gap-1.5 text-xs text-white/60 hover:text-[#f7c844] transition"
          >
            <span className="font-pixel text-[9px]">SCROLL TO EXPLORE STORY</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </section>

        {/* ============================================================ */}
        {/* WORLD 1-2: THE CONTINUOUS STORY & MOBBIN-STYLE UI ANATOMY    */}
        {/* ============================================================ */}
        <section id="story" className="reveal-section py-28 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 max-w-2xl">
              <Badge variant="pixel" className="mb-4">
                WORLD 1-2 · A LITTLE SPACE TO FOCUS
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Stays out of the way. Steps in when you need it.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
                Keep the timer tucked away as a tiny draggable pill with a
                shrinking progress ring, then click to open the illustrated
                panel whenever you want to switch modes, adjust durations, or
                review completed runs.
              </p>
            </div>

            {/* Mobbin-Inspired 3-Card Real App Showcase */}
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="stagger-card overflow-hidden flex flex-col">
                <div className="flex h-52 items-center justify-center bg-black/45 p-6 border-b border-white/10">
                  <img
                    src="/app-docs/compact.png"
                    alt="Compact focus timer pill with progress ring"
                    className="max-h-24 w-auto rounded-xl shadow-2xl border border-white/15"
                  />
                </div>
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-pixel text-[9px] text-[#f7c844]">
                      01 · COMPACT PILL
                    </span>
                    <Clock className="h-4 w-4 text-white/50" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Floating Always-On-Top Pill
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Drag anywhere on your screen. A crisp circular indicator
                    shrinks as time runs out; right-click for quick start, pause,
                    or quit.
                  </p>
                </CardContent>
              </Card>

              <Card className="stagger-card overflow-hidden flex flex-col">
                <div className="flex h-52 items-center justify-center bg-black/45 p-4 border-b border-white/10">
                  <img
                    src="/app-docs/expanded.png"
                    alt="Expanded Pomodoro timer with illustrated background"
                    className="max-h-44 w-auto rounded-xl shadow-2xl border border-white/15 object-contain"
                  />
                </div>
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-pixel text-[9px] text-sky-300">
                      02 · EXPANDED PANEL
                    </span>
                    <Layers className="h-4 w-4 text-white/50" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Illustrated Scenery &amp; Controls
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Toggle between <strong>FOCUS</strong> (auto-cycling Pomodoro
                    &amp; break) and <strong>TIMER</strong> (one-off countdown).
                    Click the timer or minus button to collapse.
                  </p>
                </CardContent>
              </Card>

              <Card className="stagger-card overflow-hidden flex flex-col">
                <div className="flex h-52 items-center justify-center bg-black/45 p-4 border-b border-white/10">
                  <img
                    src="/app-docs/settings.png"
                    alt="Settings panel for focus, break and timer durations"
                    className="max-h-44 w-auto rounded-xl shadow-2xl border border-white/15 object-contain"
                  />
                </div>
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-pixel text-[9px] text-emerald-300">
                      03 · SETTINGS &amp; LOG
                    </span>
                    <Bell className="h-4 w-4 text-white/50" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    1–1,440 Min Custom Durations
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Configure Focus, Break, and Timer minutes right inside the
                    panel. Saves locally to{" "}
                    <code className="text-amber-300">.little_pomodoro.json</code>{" "}
                    and rings the system bell on completion.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* WORLD 1-3: FEATURE POWER-UPS & PIXEL BANNER                  */}
        {/* ============================================================ */}
        <section className="reveal-section py-28 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-5">
                <Badge variant="pixel">WORLD 1-3 · POWER-UPS</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Built for deep work, not distractions.
                </h2>
                <p className="text-base text-white/75 leading-relaxed">
                  No accounts, no cloud sync bloat, no built-in music or Spotify
                  distractions — just your own playlists, a quiet timer, and
                  gentle scenery that shifts every minute.
                </p>

                <div className="overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
                  <img
                    src="/app-docs/banner.png"
                    alt="Little Pomodoro woodland cottage banner"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
                {APP_FEATURES.map((feat) => (
                  <Card
                    key={feat.world}
                    className="stagger-card p-6 hover:border-white/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="font-pixel text-[9px] px-2 py-1 rounded bg-white/10"
                        style={{ color: feat.color }}
                      >
                        {feat.world}
                      </span>
                      <span className="text-xs text-white/50">{feat.tag}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {feat.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* WORLD 1-4: INTERACTIVE 6-SCENE LO-FI GALLERY                 */}
        {/* ============================================================ */}
        <section className="reveal-section py-28 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <Badge variant="pixel" className="mb-3">
                  WORLD 1-4 · WEBSITE AMBIANCE
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  6 Cycling Lo-Fi Website Backdrops
                </h2>
              </div>
              <p className="text-sm text-white/70 max-w-md">
                This site cycles smoothly between six Lo-Fi worlds in the
                background — click any card to switch the page scenery, while
                the desktop app brings its own built-in illustrations.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SCENE_BACKGROUNDS.map((scene, idx) => {
                const isSelected = idx === activeScene;
                return (
                  <button
                    key={scene.id}
                    onClick={() => {
                      setActiveScene(idx);
                      playPowerUpSound(muted);
                    }}
                    className={`stagger-card group relative overflow-hidden rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#f7c844] shadow-[0_0_30px_rgba(247,200,68,0.28)] scale-[1.01]"
                        : "border-white/15 hover:border-white/40"
                    }`}
                  >
                    <div className="aspect-video w-full overflow-hidden">
                      <img
                        src={scene.src}
                        alt={scene.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e15] via-[#0d0e15]/25 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                      <div>
                        <span className="font-pixel text-[9px] text-[#f7c844]">
                          WORLD {scene.world}
                        </span>
                        <h3 className="text-base font-bold text-white">
                          {scene.title}
                        </h3>
                        <p className="text-xs text-white/70">{scene.vibe}</p>
                      </div>
                      {isSelected && (
                        <span className="rounded-md bg-[#f7c844] px-2 py-1 font-pixel text-[8px] text-[#16141c]">
                          ACTIVE
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* WORLD 1-5: DOWNLOAD & GITHUB REPOSITORY SHOWCASE             */}
        {/* ============================================================ */}
        <DownloadSection muted={muted} />

        {/* ============================================================ */}
        {/* WORLD 1-6: TERMINAL LAUNCHERS & FOOTER                       */}
        {/* ============================================================ */}
        <footer className="reveal-section border-t border-white/10 bg-[#0a0b10]/85 backdrop-blur-xl py-16 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <PixelTomatoMascot className="h-12 w-12" />
              <div>
                <p className="font-pixel text-xs text-[#f7c844]">
                  LITTLE POMODORO
                </p>
                <p className="text-sm text-white/70 mt-1">
                  Open-source desktop timer by{" "}
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white underline hover:text-[#f7c844]"
                  >
                    Tanish-Sarkar
                  </a>
                  . Built with Python 3.13, Tkinter &amp; PyInstaller.
                </p>
                <p className="text-xs text-white/50 mt-1 flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" />
                  Includes Windows CLI launchers: <code>Pomodoro.bat</code>,{" "}
                  <code>pomodoro.cmd</code> &amp; <code>timer.cmd</code>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
                <Button variant="glass" size="md">
                  <Github className="h-4 w-4" />
                  GitHub Repository
                </Button>
              </a>
              <a href={GITHUB_RELEASES_URL} target="_blank" rel="noreferrer">
                <Button variant="pixel" size="md">
                  <Download className="h-4 w-4" />
                  Download Latest
                </Button>
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
