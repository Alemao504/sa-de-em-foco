import { useMemo } from "react";

interface Heart {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  color: string;
  drift: number;
  rotate: number;
}

const HEART_COLORS = [
  "#e05a45",
  "#f07060",
  "#c94435",
  "#ff8a78",
  "#e05a45",
  "#ff6b8a",
  "#ffb3c1",
  "#e05a45",
];

function generateHearts(count: number): Heart[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 10 + Math.random() * 14,
    duration: 4 + Math.random() * 5,
    delay: Math.random() * 8,
    opacity: 0.25 + Math.random() * 0.55,
    color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
    drift: (Math.random() - 0.5) * 80,
    rotate: Math.random() * 360,
  }));
}

export function FallingHearts({ count = 18 }: { count?: number }) {
  const hearts = useMemo(() => generateHearts(count), [count]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 0 }}
    >
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute select-none heart-particle"
          style={{
            left: `${heart.left}%`,
            top: "-40px",
            fontSize: heart.size,
            opacity: heart.opacity,
            color: heart.color,
            animationName: "heart-fall",
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            animationTimingFunction: "ease-in",
            animationIterationCount: "infinite",
            animationFillMode: "both",
            // CSS custom properties for drift/rotate in keyframe
            ["--drift" as string]: `${heart.drift}px`,
            ["--rotate" as string]: `${heart.rotate}deg`,
            willChange: "transform, opacity",
          }}
        >
          ❤
        </span>
      ))}
    </div>
  );
}
