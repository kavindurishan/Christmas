import React, { useMemo } from 'react';

export function Snowfall() {
  const flakes = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: `${(i * 3.7 + (i % 4) * 2) % 100}%`,
      delay: `${(i * 0.65) % 10}s`,
      duration: `${8 + (i % 6) * 2}s`,
      size: `${7 + (i % 4) * 3}px`,
      opacity: 0.35 + (i % 5) * 0.12,
    }));
  }, []);

  const stars = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${(i * 17 + 7) % 96}%`,
      top: `${(i * 13 + 5) % 52}%`,
      delay: `${(i * 0.4) % 3}s`,
    }));
  }, []);

  return (
    <>
      <div className="night-sky-backdrop no-print" aria-hidden="true">
        <div className="sky-moon" />
        {stars.map((s) => (
          <span
            key={s.id}
            className="sky-star"
            style={{ left: s.left, top: s.top, animationDelay: s.delay }}
          />
        ))}
        {/* Subtle Santa Sleigh & Reindeer Silhouette */}
        <svg
          className="sky-sleigh"
          viewBox="0 0 260 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 52 C35 58, 55 58, 72 48 L75 34 L32 34 L22 44 Z"
            fill="#fde68a"
          />
          <circle cx="48" cy="27" r="6" fill="#fde68a" />
          <path d="M12 58 Q45 64 78 52" stroke="#fde68a" strokeWidth="2.5" />
          <path
            d="M80 42 Q120 35 160 32 Q195 28 235 22"
            stroke="#fde68a"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          {/* Reindeer silhouettes */}
          <ellipse cx="145" cy="34" rx="10" ry="5" fill="#fde68a" />
          <path d="M152 32 L158 22 M156 22 L162 18 M158 22 L156 17" stroke="#fde68a" strokeWidth="2" />
          <ellipse cx="190" cy="28" rx="10" ry="5" fill="#fde68a" />
          <path d="M197 26 L203 16 M201 16 L207 12 M203 16 L201 11" stroke="#fde68a" strokeWidth="2" />
          <ellipse cx="235" cy="22" rx="10" ry="5" fill="#fde68a" />
          <path d="M242 20 L248 10 M246 10 L252 6 M248 10 L246 5" stroke="#fde68a" strokeWidth="2" />
        </svg>
      </div>

      <div className="fairy-lights no-print" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} className={`bulb bulb-${i % 4}`} />
        ))}
      </div>

      <div className="snow-container no-print" aria-hidden="true">
        {flakes.map((f) => (
          <span
            key={f.id}
            className="snowflake"
            style={{
              left: f.left,
              animationDelay: f.delay,
              animationDuration: f.duration,
              fontSize: f.size,
              opacity: f.opacity,
            }}
          >
            ❄
          </span>
        ))}
      </div>
    </>
  );
}
