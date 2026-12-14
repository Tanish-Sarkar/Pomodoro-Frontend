import { useState } from "react";

export function PixelTomatoMascot({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`animate-float-slow select-none ${className}`}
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

export function MysteryBlock({ onHit }: MysteryBlockProps) {
  const [bumping, setBumping] = useState(false);
  const [coins, setCoins] = useState<number[]>([]);

  const handleClick = () => {
    setBumping(true);
    setCoins((prev) => [...prev.slice(-4), Date.now()]);
    onHit();
    setTimeout(() => setBumping(false), 180);
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      {coins.map((id) => (
        <span
          key={id}
          className="pointer-events-none absolute -top-4 font-pixel text-[10px] text-[#f7c844] drop-shadow-[0_2px_0_#16141c] animate-coin-pop"
        >
          +1 COIN
        </span>
      ))}
      <button
        onClick={handleClick}
        title="Hit the ? Block for a Focus Coin!"
        className={`pixel-btn flex h-11 w-11 items-center justify-center rounded-lg bg-[#f7c844] text-[#16141c] font-pixel text-lg cursor-pointer transition-transform ${
          bumping ? "-translate-y-2 scale-105" : ""
        }`}
      >
        ?
      </button>
    </div>
  );
}
