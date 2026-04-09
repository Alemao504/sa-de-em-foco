import { useEffect, useRef } from "react";

const COLORS = [
  "#e05a45",
  "#f07060",
  "#3dba7a",
  "#f0ece4",
  "#7a7e96",
  "#e8c86d",
];

export function Confetti() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const particles: HTMLDivElement[] = [];
    for (let i = 0; i < 40; i++) {
      const p = document.createElement("div");
      p.className = "confetti-particle";
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const x = Math.random() * 100;
      const duration = 1.5 + Math.random() * 1.0;
      const delay = Math.random() * 0.5;
      const size = 6 + Math.random() * 6;

      p.style.cssText = `
        left: ${x}%;
        top: 0;
        background: ${color};
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
      `;
      container.appendChild(p);
      particles.push(p);
    }

    return () => {
      for (const p of particles) {
        p.remove();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 100 }}
    />
  );
}
