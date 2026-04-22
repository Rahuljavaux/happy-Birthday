import { useMemo } from "react";

const HEART_COUNT = 14;
const PETAL_COUNT = 10;
const SPARKLE_COUNT = 28;

const HeartIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden="true">
    <path d="M12 21s-7.5-4.6-10-9.3C.4 8.2 2.4 4 6.2 4c2 0 3.6 1 4.8 2.6C12.2 5 13.8 4 15.8 4 19.6 4 21.6 8.2 20 11.7 19.5 16.4 12 21 12 21z" />
  </svg>
);

const SparkleIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden="true">
    <path d="M12 2l1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6z" />
  </svg>
);

const PetalIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
    <defs>
      <radialGradient id="petalGrad" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="hsl(345 100% 92%)" />
        <stop offset="60%" stopColor="hsl(345 90% 78%)" />
        <stop offset="100%" stopColor="hsl(340 80% 65%)" />
      </radialGradient>
    </defs>
    <path
      d="M12 2C8 6 6 10 6 14c0 4 3 7 6 8 3-1 6-4 6-8 0-4-2-8-6-12z"
      fill="url(#petalGrad)"
      opacity="0.9"
    />
  </svg>
);

export const FloatingHearts = () => {
  const hearts = useMemo(
    () =>
      Array.from({ length: HEART_COUNT }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 20,
        duration: 16 + Math.random() * 18,
        size: 14 + Math.random() * 22,
        drift: (Math.random() - 0.5) * 140,
        color: ["text-rose", "text-peach", "text-lavender", "text-primary-glow"][
          Math.floor(Math.random() * 4)
        ],
        opacity: 0.45 + Math.random() * 0.5,
      })),
    []
  );

  const petals = useMemo(
    () =>
      Array.from({ length: PETAL_COUNT }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 18,
        duration: 18 + Math.random() * 14,
        size: 16 + Math.random() * 18,
        drift: (Math.random() - 0.5) * 200,
      })),
    []
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: SPARKLE_COUNT }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 4,
        size: 5 + Math.random() * 13,
        color: i % 3 === 0 ? "text-accent-glow" : i % 3 === 1 ? "text-primary-glow" : "text-white",
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Soft glow orbs */}
      <div className="absolute top-1/4 -left-20 h-96 w-96 rounded-full bg-rose/30 blur-3xl animate-gentle-float" />
      <div
        className="absolute bottom-1/4 -right-20 h-96 w-96 rounded-full bg-accent-glow/30 blur-3xl animate-gentle-float"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-2/3 left-1/3 h-80 w-80 rounded-full bg-lavender/30 blur-3xl animate-gentle-float"
        style={{ animationDelay: "1s" }}
      />

      {hearts.map((h) => (
        <span
          key={`h-${h.id}`}
          className={`absolute animate-float-up ${h.color}`}
          style={{
            left: `${h.left}%`,
            bottom: "-40px",
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            ["--drift" as string]: `${h.drift}px`,
            opacity: h.opacity,
          }}
        >
          <HeartIcon
            className="drop-shadow-[0_2px_10px_hsl(340_80%_60%/0.6)]"
            style={{ width: h.size, height: h.size }}
          />
        </span>
      ))}

      {petals.map((p) => (
        <span
          key={`p-${p.id}`}
          className="absolute animate-petal-fall"
          style={{
            left: `${p.left}%`,
            top: "-40px",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            ["--drift" as string]: `${p.drift}px`,
          }}
        >
          <PetalIcon style={{ width: p.size, height: p.size }} />
        </span>
      ))}

      {sparkles.map((s) => (
        <span
          key={`sp-${s.id}`}
          className={`absolute animate-sparkle ${s.color}`}
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            animationDelay: `${s.delay}s`,
          }}
        >
          <SparkleIcon style={{ width: s.size, height: s.size }} />
        </span>
      ))}
    </div>
  );
};
