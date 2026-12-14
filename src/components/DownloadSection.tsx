import { useState } from "react";
import {
  GITHUB_ISSUES_URL,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
  PLATFORM_DOWNLOADS,
} from "@/data/pomodoroData";
import { playBlipSound } from "@/lib/sound";
import { Check, Copy, Download, ExternalLink, Github, Terminal } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";

export function DownloadSection({ muted }: { muted: boolean }) {
  const [copiedCmd, setCopiedCmd] = useState(false);

  const sourceCommands = `git clone https://github.com/Tanish-Sarkar/Pomodoro.git\ncd Pomodoro\npython -m venv .venv\npython app.py`;

  const copyCommand = () => {
    navigator.clipboard.writeText(sourceCommands).catch(() => {});
    playBlipSound(muted);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <section id="download" className="reveal-section relative py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <Badge variant="pixel" className="mb-4">
            WORLD 1-4 · DOWNLOAD &amp; GITHUB
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Get Little Pomodoro on Your Desktop
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-white/75">
            Portable, zero-bloat builds packaged via GitHub Actions. No Python
            required for release downloads — or clone the open-source repo and
            run straight from source.
          </p>

          {/* Broad, High-Visibility Primary GitHub + Release CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href={GITHUB_RELEASES_URL} target="_blank" rel="noreferrer">
              <Button variant="pixel" size="lg" className="animate-pulse-ring">
                <Download className="h-5 w-5" />
                Download Latest Release
              </Button>
            </a>
            <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
              <Button variant="glass" size="lg">
                <Github className="h-5 w-5" />
                Star / Fork on GitHub
                <ExternalLink className="h-4 w-4 opacity-70" />
              </Button>
            </a>
          </div>
        </div>

        {/* Platform Matrix Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {PLATFORM_DOWNLOADS.map((plat, idx) => (
            <div key={plat.id} data-parallax={idx === 1 ? "-26" : "-10"}>
              <Card className="stagger-card interactive-card h-full group hover:border-[#f7c844]/60 transition-colors duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-md px-2.5 py-1 font-pixel text-[9px] text-[#16141c]"
                    style={{ backgroundColor: plat.color }}
                  >
                    {plat.badge}
                  </span>
                  <span className="text-xs text-white/50">{plat.arch}</span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-white">{plat.os}</h3>
                <p className="font-mono text-xs text-[#f7c844] break-all">
                  {plat.archive}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-xl bg-black/40 p-3 border border-white/10 font-mono text-xs text-white/85">
                  {plat.runStep}
                </div>
                <p className="text-xs text-white/65 leading-relaxed">
                  {plat.note}
                </p>
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="block"
                >
                  <Button variant="glass" className="w-full">
                    <Download className="h-4 w-4" />
                    Get {plat.os} Build
                  </Button>
                </a>
              </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Run from Source Terminal Card */}
        <div data-parallax="-14" className="mt-8">
          <Card className="stagger-card interactive-card border-white/15 bg-[#0e1018]/85">
          <CardContent className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-[#4ade80] font-pixel text-[10px]">
                <Terminal className="h-4 w-4" />
                RUN FROM SOURCE · PYTHON 3.13 + TKINTER
              </div>
              <h3 className="text-2xl font-bold text-white">
                Zero Third-Party Runtime Dependencies
              </h3>
              <p className="text-sm text-white/70">
                Built purely on Python&apos;s standard library and Tkinter, with
                local JSON persistence in{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-amber-300">
                  ~/.little_pomodoro.json
                </code>
                .
              </p>
              <div className="pt-2 flex flex-wrap gap-3 text-xs">
                <a
                  href={`${GITHUB_REPO_URL}/blob/main/app.py`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-300 hover:underline inline-flex items-center gap-1"
                >
                  Explore app.py <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={GITHUB_ISSUES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/60 hover:text-white hover:underline inline-flex items-center gap-1"
                >
                  Report an Issue <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="relative flex-1 max-w-xl rounded-2xl border border-white/15 bg-black/60 p-4 font-mono text-xs sm:text-sm text-emerald-300">
              <button
                onClick={copyCommand}
                className="absolute top-3 right-3 flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs text-white/80 hover:bg-white/20 transition cursor-pointer"
              >
                {copiedCmd ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </>
                )}
              </button>
              <pre className="overflow-x-auto pr-16 leading-relaxed">
                {sourceCommands}
              </pre>
            </div>
          </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
