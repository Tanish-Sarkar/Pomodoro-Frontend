import { SCENE_BACKGROUNDS } from "@/data/pomodoroData";
import { Pause, Play, Sparkles } from "lucide-react";

interface BackgroundCyclerProps {
  activeIndex: number;
  onSelectScene: (index: number) => void;
  autoCycle: boolean;
  onToggleAutoCycle: () => void;
}

export function BackgroundCycler({
  activeIndex,
  onSelectScene,
  autoCycle,
  onToggleAutoCycle,
}: BackgroundCyclerProps) {
  const current = SCENE_BACKGROUNDS[activeIndex];

  return (
    <>
      {/* Fixed Full-Screen Cycling Lo-Fi Canvas */}
      <div
        className="fixed inset-0 -z-20 overflow-hidden bg-[#0d0e15]"
        aria-hidden="true"
      >
        {SCENE_BACKGROUNDS.map((scene, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={scene.id}
              className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
              style={{
                opacity: isActive ? 1 : 0,
                zIndex: isActive ? 1 : 0,
              }}
            >
              <img
                src={scene.src}
                alt={scene.title}
                className="h-full w-full object-cover object-center animate-ken-burns"
              />
            </div>
          );
        })}

        {/* Warm Lo-Fi vignette + readability gradient */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0d0e15]/75 via-[#0d0e15]/45 to-[#0d0e15]/90" />
        <div className="absolute inset-0 z-10 bg-radial from-transparent via-[#0d0e15]/20 to-[#0d0e15]/80" />
        <div className="lofi-grain absolute inset-0 z-20 opacity-60 pointer-events-none" />
      </div>

      {/* Floating World Switcher HUD (Bottom Left) */}
      <div className="fixed bottom-4 left-4 z-40 hidden sm:flex items-center gap-2 rounded-2xl border border-white/15 bg-[#11121c]/80 px-3 py-2 backdrop-blur-xl shadow-2xl">
        <button
          onClick={onToggleAutoCycle}
          title={autoCycle ? "Pause background cycle" : "Resume background cycle"}
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[#f7c844] hover:bg-white/20 transition cursor-pointer"
        >
          {autoCycle ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>

        <div className="flex flex-col pr-2 border-r border-white/10">
          <span className="font-pixel text-[9px] text-[#f7c844] flex items-center gap-1">
            <Sparkles className="h-2.5 w-2.5" /> WORLD {current.world}
          </span>
          <span className="text-[11px] font-medium text-white/85 whitespace-nowrap">
            {current.title}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {SCENE_BACKGROUNDS.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => onSelectScene(idx)}
              title={`World ${scene.world}: ${scene.title}`}
              className={`h-6 px-2 rounded-md font-pixel text-[9px] transition-all cursor-pointer ${
                idx === activeIndex
                  ? "bg-[#f7c844] text-[#16141c] shadow-[0_2px_0_#16141c] -translate-y-0.5"
                  : "bg-white/5 text-white/60 hover:bg-white/15 hover:text-white"
              }`}
            >
              {scene.world}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
