import React, { useMemo } from 'react';

export function Snowfall() {
  const flakes = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: `${(i * 3.7 + (i % 4) * 2) % 100}%`,
      delay: `${(i * 0.65) % 10}s`,
      duration: `${9 + (i % 6) * 2}s`,
      size: `${6 + (i % 4) * 3}px`,
      opacity: 0.3 + (i % 5) * 0.12,
    }));
  }, []);

  const stars = useMemo(() => {
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      left: `${(i * 19 + 7) % 97}%`,
      top: `${(i * 11 + 4) % 58}%`,
      delay: `${(i * 0.35) % 3.2}s`,
    }));
  }, []);

  return (
    <>
      <div className="night-sky-backdrop no-print" aria-hidden="true">
        {/* Realistic textured Full Moon */}
        <svg className="sky-moon-real" viewBox="0 0 120 120">
          <defs>
            <radialGradient id="realMoonGrad" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fffef5" />
              <stop offset="55%" stopColor="#fef3c7" />
              <stop offset="85%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#d9b96b" />
            </radialGradient>
            <clipPath id="moonClip">
              <circle cx="60" cy="60" r="54" />
            </clipPath>
          </defs>
          <circle cx="60" cy="60" r="54" fill="url(#realMoonGrad)" />
          <g clipPath="url(#moonClip)" opacity="0.24" fill="#92713a">
            <ellipse cx="42" cy="44" rx="18" ry="14" transform="rotate(-15 42 44)" />
            <ellipse cx="74" cy="48" rx="14" ry="18" transform="rotate(20 74 48)" />
            <ellipse cx="56" cy="76" rx="20" ry="11" transform="rotate(8 56 76)" />
            <circle cx="34" cy="68" r="8" />
            <circle cx="80" cy="76" r="6" />
            <circle cx="58" cy="30" r="5" />
          </g>
          <g clipPath="url(#moonClip)" opacity="0.18" fill="#785a28">
            <circle cx="48" cy="52" r="4" />
            <circle cx="68" cy="62" r="3.5" />
            <circle cx="40" cy="74" r="2.5" />
            <circle cx="75" cy="38" r="3" />
          </g>
        </svg>

        {stars.map((s) => (
          <span
            key={s.id}
            className="sky-star"
            style={{ left: s.left, top: s.top, animationDelay: s.delay }}
          />
        ))}

        {/* Refined Editorial Santa & Reindeer Sleigh Silhouette with Stardust */}
        <svg
          className="sky-sleigh-wrap"
          viewBox="0 0 420 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="sleighGold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.25" />
              <stop offset="45%" stopColor="#fde68a" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Stardust trail */}
          <path
            d="M12 88 Q75 82 135 66"
            stroke="url(#sleighGold)"
            strokeWidth="1.5"
            strokeDasharray="2 5"
          />
          <circle cx="28" cy="84" r="1.4" fill="#fde68a" opacity="0.6" />
          <circle cx="48" cy="79" r="1.8" fill="#fef3c7" opacity="0.7" />
          <circle cx="68" cy="83" r="1.2" fill="#fde68a" opacity="0.5" />

          {/* Ornate Sleigh */}
          <path
            d="M84 72 C96 78, 128 76, 146 66 L150 50 C140 52, 132 48, 124 48 L100 48 C94 48, 90 54, 84 62 Z"
            fill="url(#sleighGold)"
          />
          {/* Sleigh runners */}
          <path
            d="M78 78 Q118 86 154 70 C158 68, 160 64, 156 62"
            stroke="#fde68a"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Gift sack & Santa */}
          <circle cx="104" cy="44" r="8" fill="#fef3c7" opacity="0.85" />
          <path d="M114 48 C116 38, 126 36, 128 48 Z" fill="#fef3c7" />
          <circle cx="121" cy="34" r="4.5" fill="#fef3c7" />

          {/* Reins */}
          <path
            d="M132 46 Q200 44 260 36 Q315 28 365 20"
            stroke="#fde68a"
            strokeWidth="1"
            opacity="0.7"
          />

          {/* 4 Leaping Reindeer */}
          {[
            { x: 205, y: 44, s: 0.92 },
            { x: 255, y: 37, s: 0.95 },
            { x: 306, y: 29, s: 0.98 },
            { x: 358, y: 21, s: 1 },
          ].map((r, i) => (
            <g key={i} transform={`translate(${r.x}, ${r.y}) scale(${r.s})`} fill="#f8fafc">
              {/* Body */}
              <ellipse cx="0" cy="4" rx="13" ry="5.2" />
              {/* Neck & Head */}
              <path d="M9 2 L16 -8 L22 -7 L19 -3 L13 4 Z" />
              {/* Antlers */}
              <path
                d="M16 -8 L14 -16 M14 -13 L11 -15 M16 -8 L19 -15 M18 -12 L21 -14"
                stroke="#fde68a"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Leaping legs */}
              <path
                d="M-8 7 L-17 14 M-4 8 L-9 16 M8 6 L16 12 M10 5 L18 8"
                stroke="#f8fafc"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          ))}
        </svg>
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
