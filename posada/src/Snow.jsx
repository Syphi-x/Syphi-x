import { useMemo } from "react";

export default function Snow({ count = 26 }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        char: i % 3 ? "•" : "❄",
        left: `${Math.random() * 100}%`,
        size: `${8 + Math.random() * 12}px`,
        opacity: 0.5 + Math.random() * 0.5,
        duration: `${9 + Math.random() * 10}s`,
        delay: `${-Math.random() * 18}s`,
        dx: `${Math.random() * 80 - 40}px`,
      })),
    [count],
  );

  return (
    <div className="snow pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="flake"
          style={{
            left: f.left,
            fontSize: f.size,
            opacity: f.opacity,
            animationDuration: f.duration,
            animationDelay: f.delay,
            "--dx": f.dx,
          }}
        >
          {f.char}
        </span>
      ))}
    </div>
  );
}
