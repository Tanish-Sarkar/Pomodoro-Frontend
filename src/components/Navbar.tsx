import { useEffect, useRef } from "react";
import gsap from "gsap";
import { GITHUB_RELEASES_URL, GITHUB_REPO_URL } from "@/data/pomodoroData";
import { Download, Github, Volume2, VolumeX } from "lucide-react";
import { PixelTomatoMascot } from "./PixelSprites";
import { Button } from "./ui/button";

interface NavbarProps {
  coins: number;
  muted: boolean;
  onToggleMute: () => void;
  worldCode: string;
}

export function Navbar({ coins, muted, onToggleMute, worldCode }: NavbarProps) {
  const coinRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!coinRef.current) return;
    gsap.fromTo(
      coinRef.current,
      { scale: 1.28, y: -3 },
      { scale: 1, y: 0, duration: 0.45, ease: "elastic.out(1, 0.5)" }
    );
  }, [coins]);

  useEffect(() => {
    if (!worldRef.current) return;
    gsap.fromTo(
      worldRef.current,
      { y: -6, opacity: 0.4 },
      { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
    );
  }, [worldCode]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-6">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#11121c]/75 px-4 py-2.5 backdrop-blur-xl shadow-2xl">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-2.5 group">
          <PixelTomatoMascot className="h-8 w-8 shrink-0" />
          <div className="flex flex-col">
            <span className="font-pixel text-[11px] sm:text-xs tracking-wider text-white group-hover:text-[#f7c844] transition-colors">
              LITTLE POMODORO
            </span>
            <span className="text-[11px] text-white/60 hidden sm:block">
              Lo-Fi Desktop Focus Companion
            </span>
          </div>
        </a>

        {/* Mario-style HUD Counters */}
        <div className="hidden md:flex items-center gap-5 rounded-xl border border-white/10 bg-black/30 px-4 py-1.5">
          <div ref={coinRef} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full bg-[#f7c844] shadow-[0_0_8px_#f7c844]" />
            <span className="font-pixel text-[10px] text-[#f7c844]">
              COINS × {String(coins).padStart(2, "0")}
            </span>
          </div>
          <div className="h-3.5 w-px bg-white/15" />
          <div ref={worldRef} className="font-pixel text-[10px] text-sky-300">
            WORLD {worldCode}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleMute}
            title={muted ? "Unmute 8-bit SFX" : "Mute 8-bit SFX"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80 hover:bg-white/15 hover:text-white transition cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex"
          >
            <Button variant="glass" size="sm">
              <Github className="h-4 w-4" />
              GitHub
            </Button>
          </a>

          <a href={GITHUB_RELEASES_URL} target="_blank" rel="noreferrer">
            <Button variant="pixel" size="sm">
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </Button>
          </a>
        </div>

        {/* GSAP Scrubbed Scroll Progress Bar */}
        <div
          className="nav-scroll-progress pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#f7c844] via-[#38bdf8] to-[#4ade80]"
          aria-hidden="true"
        />
      </nav>
    </header>
  );
}
