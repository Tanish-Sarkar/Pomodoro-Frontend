import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  APP_FEATURES,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
  SCENE_BACKGROUNDS,
} from "@/data/pomodoroData";
import { playCoinSound } from "@/lib/sound";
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
  const [coins, setCoins] = useState(3);
  const [muted, setMuted] = useState(false);

  const mainRef = useRef<HTMLDivElement>(null);

  // Smoothly cycle through all 6 Lo-Fi website backgrounds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveScene((prev) => (prev + 1) % SCENE_BACKGROUNDS.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, []);

  // Lenis smooth scroll + GSAP ScrollTrigger parallax & playful micro-interactions
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      anchors: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const cleanups: Array<() => void> = [];
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // 1. Hero bouncy stagger entrance
        gsap.from(".hero-stagger", {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.11,
          ease: "power3.out",
        });

        // 2. Navbar scroll progress bar
        gsap.to(".nav-scroll-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: mainRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        // 3. Cycling Lo-Fi website background parallax
        gsap.fromTo(
          ".bg-parallax-layer",
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: mainRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );

        // 4. Hero split-depth parallax (copy vs interactive timer widget)
        gsap.to(".hero-parallax-copy", {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-parallax-widget", {
          y: -74,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-scroll-cue", {
          y: 24,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "45% top",
            scrub: true,
          },
        });

        // 5. Section story reveals
        gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
          gsap.from(section, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 84%",
              once: true,
            },
          });
        });

        // 6. Card stagger entrance with subtle playful pop
        gsap.utils.toArray<HTMLElement>(".stagger-card").forEach((card, idx) => {
          gsap.from(card, {
            y: 34,
            scale: 0.96,
            opacity: 0,
            duration: 0.65,
            delay: (idx % 4) * 0.08,
            ease: "back.out(1.25)",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          });
        });

        // 7. Scrubbed scroll parallax for cards & showcase columns
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const offset = Number(el.dataset.parallax ?? -20);
          gsap.to(el, {
            y: offset,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        });

        // 8. Inner parallax zoom/pan on the woodland banner
        gsap.fromTo(
          ".banner-parallax-img",
          { yPercent: -6, scale: 1.12 },
          {
            yPercent: 6,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: ".banner-parallax-frame",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        // 9. Playful GSAP hover micro-interactions on interactive cards
        gsap.utils.toArray<HTMLElement>(".interactive-card").forEach((card) => {
          const media = card.querySelector<HTMLElement>(".card-float-media");
          const badge = card.querySelector<HTMLElement>(".card-badge-pop");

          const onEnter = () => {
            gsap.to(card, {
              y: -6,
              scale: 1.015,
              duration: 0.28,
              ease: "power2.out",
              overwrite: "auto",
            });
            if (media) {
              gsap.to(media, {
                scale: 1.06,
                rotation: -1.5,
                y: -3,
                duration: 0.35,
                ease: "back.out(1.8)",
                overwrite: "auto",
              });
            }
            if (badge) {
              gsap.to(badge, {
                scale: 1.08,
                rotation: -2,
                duration: 0.28,
                ease: "back.out(2)",
                overwrite: "auto",
              });
            }
          };

          const onLeave = () => {
            gsap.to(card, {
              y: 0,
              scale: 1,
              duration: 0.35,
              ease: "power2.out",
              overwrite: "auto",
            });
            if (media) {
              gsap.to(media, {
                scale: 1,
                rotation: 0,
                y: 0,
                duration: 0.35,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
            if (badge) {
              gsap.to(badge, {
                scale: 1,
                rotation: 0,
                duration: 0.3,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
          };

          card.addEventListener("mouseenter", onEnter);
          card.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            card.removeEventListener("mouseenter", onEnter);
            card.removeEventListener("mouseleave", onLeave);
          });
        });
      }, mainRef);

      return () => {
        cleanups.forEach((fn) => fn());
        cleanups.length = 0;
        ctx.revert();
      };
    });

    ScrollTrigger.refresh();

    return () => {
      mm.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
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
    <div ref={mainRef} id="top" className="relative min-h-screen text-[#f5f0e6]">
      {/* 6-Scene Smoothly Cycling Lo-Fi Website Background */}
      <BackgroundCycler activeIndex={activeScene} />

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
        <section className="hero-section relative flex min-h-screen flex-col items-center justify-center px-4 pt-28 pb-16 sm:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Broad GitHub / Download CTAs */}
            <div className="hero-parallax-copy lg:col-span-6 space-y-6 text-center lg:text-left">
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
            <div className="hero-parallax-widget lg:col-span-6">
              <div className="hero-stagger">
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
          </div>

          <a
            href="#story"
            className="hero-scroll-cue mt-12 inline-flex flex-col items-center gap-1.5 text-xs text-white/60 hover:text-[#f7c844] transition"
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
              <div data-parallax="-12">
                <Card className="stagger-card interactive-card h-full overflow-hidden flex flex-col">
                  <div className="flex h-52 items-center justify-center bg-black/45 p-6 border-b border-white/10">
                    <img
                      src="/app-docs/compact.png"
                      alt="Compact focus timer pill with progress ring"
                      className="card-float-media max-h-24 w-auto rounded-xl shadow-2xl border border-white/15"
                    />
                  </div>
                  <CardContent className="p-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="card-badge-pop font-pixel text-[9px] text-[#f7c844]">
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
              </div>

              <div data-parallax="-30">
                <Card className="stagger-card interactive-card h-full overflow-hidden flex flex-col">
                  <div className="flex h-52 items-center justify-center bg-black/45 p-4 border-b border-white/10">
                    <img
                      src="/app-docs/expanded.png"
                      alt="Expanded Pomodoro timer with illustrated background"
                      className="card-float-media max-h-44 w-auto rounded-xl shadow-2xl border border-white/15 object-contain"
                    />
                  </div>
                  <CardContent className="p-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="card-badge-pop font-pixel text-[9px] text-sky-300">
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
              </div>

              <div data-parallax="-18">
                <Card className="stagger-card interactive-card h-full overflow-hidden flex flex-col">
                  <div className="flex h-52 items-center justify-center bg-black/45 p-4 border-b border-white/10">
                    <img
                      src="/app-docs/settings.png"
                      alt="Settings panel for focus, break and timer durations"
                      className="card-float-media max-h-44 w-auto rounded-xl shadow-2xl border border-white/15 object-contain"
                    />
                  </div>
                  <CardContent className="p-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="card-badge-pop font-pixel text-[9px] text-emerald-300">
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
          </div>
        </section>

        {/* ============================================================ */}
        {/* WORLD 1-3: FEATURE POWER-UPS & PIXEL BANNER                  */}
        {/* ============================================================ */}
        <section className="reveal-section py-28 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div data-parallax="-14" className="lg:col-span-5 space-y-5">
                <Badge variant="pixel">WORLD 1-3 · POWER-UPS</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Built for deep work, not distractions.
                </h2>
                <p className="text-base text-white/75 leading-relaxed">
                  No accounts, no cloud sync bloat, no built-in music or Spotify
                  distractions — just your own playlists, a quiet timer, and
                  gentle scenery that shifts every minute.
                </p>

                <div className="banner-parallax-frame overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
                  <img
                    src="/app-docs/banner.png"
                    alt="Little Pomodoro woodland cottage banner"
                    className="banner-parallax-img w-full h-auto object-cover will-change-transform"
                  />
                </div>
              </div>

              <div data-parallax="-32" className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
                {APP_FEATURES.map((feat) => (
                  <Card
                    key={feat.world}
                    className="stagger-card interactive-card p-6 hover:border-white/30 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="card-badge-pop font-pixel text-[9px] px-2 py-1 rounded bg-white/10"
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
        {/* WORLD 1-4: DOWNLOAD & GITHUB REPOSITORY SHOWCASE             */}
        {/* ============================================================ */}
        <DownloadSection muted={muted} />

        {/* ============================================================ */}
        {/* WORLD 1-5: TERMINAL LAUNCHERS & FOOTER                       */}
        {/* ============================================================ */}
        <footer className="reveal-section px-4 pb-10 pt-6 sm:px-6">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-white/20 bg-[#12131d]/40 p-8 sm:p-10 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)]">
            {/* Subtle glass specular highlight */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.10] via-white/[0.02] to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-4">
                <PixelTomatoMascot className="h-12 w-12 shrink-0" />
                <div>
                  <p className="font-pixel text-xs text-[#f7c844]">
                    LITTLE POMODORO
                  </p>
                  <p className="text-sm text-white/80 mt-1">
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
                  <p className="text-xs text-white/60 mt-1 flex flex-wrap items-center gap-1.5">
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
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
