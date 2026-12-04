import React, { useMemo } from 'react';

export function Snowfall() {
  const flakes = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${(i * 3.7 + (i % 4) * 2) % 100}%`,
      delay: `${(i * 0.65) % 10}s`,
      duration: `${8 + (i % 6) * 2}s`,
      size: `${7 + (i % 4) * 3}px`,
      opacity: 0.35 + (i % 5) * 0.12,
    }));
  }, []);

  const stars = useMemo(() => {
    return Array.from({ length: 34 }, (_, i) => ({
      id: i,
      left: `${(i * 17 + 7) % 96}%`,
      top: `${(i * 13 + 5) % 52}%`,
      delay: `${(i * 0.4) % 3}s`,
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

        {/* Santa Sleigh & Reindeer Silhouette */}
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
          <ellipse cx="145" cy="34" rx="10" ry="5" fill="#fde68a" />
          <path d="M152 32 L158 22 M156 22 L162 18 M158 22 L156 17" stroke="#fde68a" strokeWidth="2" />
          <ellipse cx="190" cy="28" rx="10" ry="5" fill="#fde68a" />
          <path d="M197 26 L203 16 M201 16 L207 12 M203 16 L201 11" stroke="#fde68a" strokeWidth="2" />
          <ellipse cx="235" cy="22" rx="10" ry="5" fill="#fde68a" />
          <path d="M242 20 L248 10 M246 10 L252 6 M248 10 L246 5" stroke="#fde68a" strokeWidth="2" />
        </svg>

        {/* Snowy Christmas Village, Castle, Pine Trees & Lanterns Horizon */}
        <svg
          className="village-horizon"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Distant Snowy Mountains */}
          <path
            d="M0 240 L180 130 L340 205 L540 105 L760 210 L980 95 L1180 185 L1340 120 L1440 190 L1440 320 L0 320 Z"
            fill="#091d42"
          />
          <path
            d="M180 130 L215 152 L175 148 L152 158 Z M540 105 L585 135 L542 128 L508 136 Z M980 95 L1030 130 L978 122 L942 132 Z"
            fill="#dbeafe"
            opacity="0.35"
          />

          {/* Castle on the Right Hill */}
          <g transform="translate(930, 52)" fill="#0d2654">
            <rect x="30" y="55" width="90" height="65" />
            <rect x="20" y="38" width="22" height="82" />
            <polygon points="20,38 31,12 42,38" />
            <rect x="64" y="24" width="24" height="96" />
            <polygon points="64,24 76,-4 88,24" />
            <rect x="108" y="42" width="20" height="78" />
            <polygon points="108,42 118,18 128,42" />
            {/* Castle warm lit windows */}
            <g fill="#fbbf24" opacity="0.85">
              <rect x="28" y="50" width="6" height="10" rx="3" />
              <rect x="73" y="38" width="6" height="12" rx="3" />
              <rect x="73" y="60" width="6" height="12" rx="3" />
              <rect x="50" y="72" width="7" height="11" rx="3" />
              <rect x="92" y="72" width="7" height="11" rx="3" />
              <rect x="115" y="54" width="6" height="10" rx="3" />
            </g>
          </g>

          {/* Back Pine Forest */}
          <g fill="#061936">
            {[40, 110, 290, 440, 620, 770, 880, 1120, 1260, 1380].map((x, idx) => (
              <polygon
                key={idx}
                points={`${x},165 ${x - 36},265 ${x + 36},265`}
              />
            ))}
          </g>

          {/* Cozy Snow-Roofed Village Houses */}
          {/* House 1 (Left) */}
          <g transform="translate(130, 175)">
            <rect x="12" y="35" width="96" height="68" fill="#0d254f" />
            <rect x="86" y="8" width="14" height="28" fill="#0d254f" />
            <polygon points="4,38 60,4 116,38" fill="#1e3a6e" />
            <path d="M4,38 L60,4 L116,38 L108,42 L60,12 L12,42 Z" fill="#e2e8f0" opacity="0.88" />
            <rect x="28" y="54" width="20" height="22" rx="2" fill="#fbbf24" opacity="0.9" />
            <rect x="70" y="54" width="20" height="22" rx="2" fill="#fbbf24" opacity="0.9" />
            <rect x="52" y="72" width="16" height="31" rx="2" fill="#78350f" />
          </g>

          {/* House 2 (Center-Left) */}
          <g transform="translate(350, 185)">
            <rect x="10" y="32" width="110" height="66" fill="#0b2046" />
            <polygon points="2,34 65,0 128,34" fill="#1e3a6e" />
            <path d="M2,34 L65,0 L128,34 L120,38 L65,8 L10,38 Z" fill="#e2e8f0" opacity="0.88" />
            <rect x="26" y="50" width="18" height="20" rx="2" fill="#fcd34d" opacity="0.9" />
            <rect x="56" y="50" width="18" height="20" rx="2" fill="#fcd34d" opacity="0.9" />
            <rect x="86" y="50" width="18" height="20" rx="2" fill="#fcd34d" opacity="0.9" />
          </g>

          {/* House 3 (Center-Right) */}
          <g transform="translate(720, 182)">
            <rect x="10" y="32" width="98" height="68" fill="#0d254f" />
            <polygon points="2,34 59,2 116,34" fill="#1e3a6e" />
            <path d="M2,34 L59,2 L116,34 L108,38 L59,10 L10,38 Z" fill="#e2e8f0" opacity="0.88" />
            <rect x="24" y="52" width="22" height="22" rx="2" fill="#fbbf24" opacity="0.9" />
            <rect x="68" y="52" width="22" height="22" rx="2" fill="#fbbf24" opacity="0.9" />
          </g>

          {/* House 4 (Right) */}
          <g transform="translate(1150, 178)">
            <rect x="10" y="34" width="106" height="68" fill="#0b2046" />
            <polygon points="2,36 63,4 124,36" fill="#1e3a6e" />
            <path d="M2,36 L63,4 L124,36 L116,40 L63,12 L10,40 Z" fill="#e2e8f0" opacity="0.88" />
            <rect x="28" y="54" width="20" height="22" rx="2" fill="#fcd34d" opacity="0.9" />
            <rect x="74" y="54" width="20" height="22" rx="2" fill="#fcd34d" opacity="0.9" />
          </g>

          {/* Foreground Snowy Pine Trees */}
          {[75, 275, 535, 645, 865, 1075, 1320].map((x, idx) => (
            <g key={idx} transform={`translate(${x}, ${idx % 2 === 0 ? 185 : 198})`}>
              <polygon points="0,0 -26,55 26,55" fill="#0b2e2a" />
              <polygon points="0,25 -34,85 34,85" fill="#082320" />
              <polygon points="0,0 -14,26 14,26" fill="#e2e8f0" opacity="0.45" />
            </g>
          ))}

          {/* Warm Glowing Street Lanterns */}
          {[245, 500, 690, 1020, 1290].map((x, idx) => (
            <g key={idx} transform={`translate(${x}, 218)`}>
              <circle cx="0" cy="4" r="24" fill="url(#lanternGlow)" />
              <rect x="-2" y="10" width="4" height="58" fill="#1e293b" />
              <rect x="-5" y="-2" width="10" height="12" rx="2" fill="#fde047" />
            </g>
          ))}

          {/* Soft Snowy Ground */}
          <path
            d="M0 272 Q360 250 720 270 T1440 264 L1440 320 L0 320 Z"
            fill="#dbeafe"
            opacity="0.22"
          />
          <path
            d="M0 288 Q420 274 840 288 T1440 282 L1440 320 L0 320 Z"
            fill="#eff6ff"
            opacity="0.28"
          />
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
