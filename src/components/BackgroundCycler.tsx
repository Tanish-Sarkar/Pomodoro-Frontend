import { SCENE_BACKGROUNDS } from "@/data/pomodoroData";

interface BackgroundCyclerProps {
  activeIndex: number;
}

export function BackgroundCycler({ activeIndex }: BackgroundCyclerProps) {
  return (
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

      {/* Balanced Lo-Fi vignette so the 6 artworks shine through while text stays readable */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0d0e15]/55 via-[#0d0e15]/25 to-[#0d0e15]/75" />
      <div className="lofi-grain absolute inset-0 z-20 opacity-40 pointer-events-none" />
    </div>
  );
}
