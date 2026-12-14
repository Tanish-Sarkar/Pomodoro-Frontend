import { useRef, useState } from "react";
import gsap from "gsap";

export function PixelTomatoMascot({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  const handleBoing = () => {
    if (!svgRef.current) return;
    gsap.killTweensOf(svgRef.current);
    gsap
      .timeline()
      .to(svgRef.current, {
        scaleX: 1.18,
        scaleY: 0.84,
        rotation: -6,
        duration: 0.09,
        ease: "power2.out",
      })
      .to(svgRef.current, {
        scaleX: 0.92,
        scaleY: 1.14,
        y: -7,
        rotation: 8,
        duration: 0.14,
        ease: "power2.out",
      })
      .to(svgRef.current, {
        scaleX: 1,
        scaleY: 1,
        y: 0,
        rotation: 0,
        duration: 0.45,
        ease: "elastic.out(1, 0.45)",
      });
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 16 16"
      onMouseEnter={handleBoing}
      onClick={handleBoing}
      className={`animate-float-slow select-none cursor-pointer ${className}`}
      shapeRendering="crispEdges"
      aria-label="Little Pomodoro pixel mascot"
    >
      {/* Stem & Leaf */}
      <rect x="7" y="1" width="2" height="2" fill="#22c55e" />
      <rect x="5" y="2" width="2" height="1" fill="#4ade80" />
      <rect x="9" y="2" width="3" height="1" fill="#16a34a" />
      {/* Tomato Body */}
      <rect x="4" y="3" width="8" height="1" fill="#ef4444" />
      <rect x="3" y="4" width="10" height="2" fill="#ef4444" />
      <rect x="2" y="6" width="12" height="5" fill="#dc2626" />
      <rect x="3" y="11" width="10" height="2" fill="#b91c1c" />
      <rect x="5" y="13" width="6" height="1" fill="#991b1b" />
      {/* Highlight */}
      <rect x="4" y="5" width="2" height="2" fill="#fca5a5" />
      {/* Cute Pixel Eyes */}
      <rect x="5" y="7" width="1" height="2" fill="#16141c" />
      <rect x="10" y="7" width="1" height="2" fill="#16141c" />
      {/* Rosy Cheeks */}
      <rect x="4" y="9" width="1" height="1" fill="#fda4af" />
      <rect x="11" y="9" width="1" height="1" fill="#fda4af" />
      {/* Smile */}
      <rect x="7" y="9" width="2" height="1" fill="#16141c" />
    </svg>
  );
}

interface MysteryBlockProps {
  onHit: () => void;
}

const SPARK_OFFSETS = [
  { x: -24, y: -22, color: "#f7c844" },
  { x: 24, y: -20, color: "#38bdf8" },
  { x: -20, y: 12, color: "#4ade80" },
  { x: 22, y: 14, color: "#fb7185" },
];

export function MysteryBlock({ onHit }: MysteryBlockProps) {
  const [coins, setCoins] = useState<number[]>([]);
  const btnRef = useRef<HTMLButtonElement>(null);
  const sparksRef = useRef<(HTMLSpanElement | null)[]>([]);

  const handleClick = () => {
    setCoins((prev) => [...prev.slice(-4), Date.now()]);
    onHit();

    if (btnRef.current) {
      gsap.killTweensOf(btnRef.current);
      gsap
        .timeline()
        .to(btnRef.current, {
          y: -14,
          scaleX: 1.15,
          scaleY: 0.88,
          rotation: -4,
          duration: 0.09,
          ease: "power2.out",
        })
        .to(btnRef.current, {
          y: 0,
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          duration: 0.5,
          ease: "elastic.out(1.1, 0.45)",
        });
    }

    sparksRef.current.forEach((spark, idx) => {
      if (!spark) return;
      const target = SPARK_OFFSETS[idx];
      gsap.killTweensOf(spark);
      gsap.fromTo(
        spark,
        { x: 0, y: 0, scale: 1.2, opacity: 1 },
        {
          x: target.x,
          y: target.y,
          scale: 0,
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
        }
      );
    });
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      {SPARK_OFFSETS.map((spark, idx) => (
        <span
          key={idx}
          ref={(el) => {
            sparksRef.current[idx] = el;
          }}
          className="pointer-events-none absolute h-2 w-2 rounded-[2px] opacity-0"
          style={{ backgroundColor: spark.color }}
        />
      ))}
      {coins.map((id) => (
        <span
          key={id}
          className="pointer-events-none absolute -top-4 font-pixel text-[10px] text-[#f7c844] drop-shadow-[0_2px_0_#16141c] animate-coin-pop"
        >
          +1 COIN
        </span>
      ))}
      <button
        ref={btnRef}
        onClick={handleClick}
        title="Hit the ? Block for a Focus Coin!"
        className="pixel-btn flex h-11 w-11 items-center justify-center rounded-lg bg-[#f7c844] text-[#16141c] font-pixel text-lg cursor-pointer"
      >
        ?
      </button>
    </div>
  );
}
