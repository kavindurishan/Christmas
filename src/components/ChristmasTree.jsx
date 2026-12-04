import React, { useMemo } from 'react';

/**
 * Compute deterministic (x, y) coordinates inside the SVG pine tree canopy
 * (viewBox 0 0 420 520) so ANY number of wishes fills the tree organically.
 */
function getOrnamentCoords(index, total) {
  const count = Math.max(total, 1);
  const t = count === 1 ? 0.36 : index / (count - 1);
  const y = 124 + t * 288; // 124 (upper canopy) to 412 (lower branches)
  const maxHalfWidth = 28 + t * 126;
  const angle = index * 2.39996; // Golden angle spread
  const x = 210 + Math.sin(angle) * maxHalfWidth;
  return { x, y };
}

const ORNAMENT_PALETTES = {
  crimson: { main: '#dc2626', dark: '#7f1d1d', light: '#fca5a5' },
  gold: { main: '#f59e0b', dark: '#92400e', light: '#fef08a' },
  emerald: { main: '#10b981', dark: '#064e3b', light: '#a7f3d0' },
  midnight: { main: '#2563eb', dark: '#1e3a8a', light: '#bfdbfe' },
};

export function ChristmasTree({ wishes, onSelectWish }) {
  const microLights = useMemo(
    () => [
      { x: 192, y: 120 }, { x: 226, y: 132 }, { x: 175, y: 162 },
      { x: 214, y: 172 }, { x: 245, y: 185 }, { x: 155, y: 215 },
      { x: 196, y: 228 }, { x: 238, y: 222 }, { x: 266, y: 245 },
      { x: 135, y: 272 }, { x: 180, y: 280 }, { x: 228, y: 274 },
      { x: 278, y: 292 }, { x: 112, y: 330 }, { x: 162, y: 338 },
      { x: 212, y: 328 }, { x: 264, y: 342 }, { x: 302, y: 356 },
      { x: 96, y: 392 }, { x: 148, y: 398 }, { x: 204, y: 392 },
      { x: 256, y: 398 }, { x: 318, y: 405 },
    ],
    []
  );

  return (
    <div className="tree-stage">
      <svg
        viewBox="0 0 420 520"
        width="100%"
        role="img"
        aria-label="SLIIT Shuttle Christmas Wish Tree"
      >
        <defs>
          <radialGradient id="treeAmbient" cx="50%" cy="52%" r="50%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.16" />
            <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#061329" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="topStarGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#fde68a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="pineDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14533b" />
            <stop offset="65%" stopColor="#0b3526" />
            <stop offset="100%" stopColor="#051f16" />
          </linearGradient>

          <linearGradient id="pineMid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b6b4c" />
            <stop offset="70%" stopColor="#0f4430" />
            <stop offset="100%" stopColor="#07291c" />
          </linearGradient>

          <linearGradient id="pineLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#227d5a" />
            <stop offset="100%" stopColor="#0d3d2b" />
          </linearGradient>

          <linearGradient id="trunkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3e2314" />
            <stop offset="50%" stopColor="#5c3620" />
            <stop offset="100%" stopColor="#2b170c" />
          </linearGradient>

          {/* 3D Bauble Gradients per color */}
          {Object.entries(ORNAMENT_PALETTES).map(([key, pal]) => (
            <radialGradient key={key} id={`bauble-${key}`} cx="34%" cy="30%" r="68%">
              <stop offset="0%" stopColor={pal.light} />
              <stop offset="45%" stopColor={pal.main} />
              <stop offset="100%" stopColor={pal.dark} />
            </radialGradient>
          ))}
        </defs>

        {/* Soft ambient glow behind tree */}
        <ellipse cx="210" cy="275" rx="195" ry="225" fill="url(#treeAmbient)" />

        {/* Soft snowy ground mound */}
        <ellipse cx="210" cy="480" rx="155" ry="22" fill="#e0f2fe" opacity="0.22" />
        <ellipse cx="210" cy="476" rx="115" ry="14" fill="#ffffff" opacity="0.28" />

        {/* Tree Trunk */}
        <rect x="190" y="428" width="40" height="48" rx="6" fill="url(#trunkGrad)" />

        {/* Layered Realistic Pine Boughs (bottom to top) */}
        {/* Tier 5 (Base) */}
        <path
          d="M210 265 C155 320, 88 378, 38 432 C98 424, 152 444, 210 438 C268 444, 322 424, 382 432 C332 378, 265 320, 210 265 Z"
          fill="url(#pineDark)"
        />
        {/* Tier 4 */}
        <path
          d="M210 205 C162 256, 108 314, 62 368 C118 360, 160 378, 210 372 C260 378, 302 360, 358 368 C312 314, 258 256, 210 205 Z"
          fill="url(#pineMid)"
        />
        {/* Tier 3 */}
        <path
          d="M210 150 C170 198, 128 250, 88 302 C136 294, 170 310, 210 304 C250 310, 284 294, 332 302 C292 250, 250 198, 210 150 Z"
          fill="url(#pineDark)"
        />
        {/* Tier 2 */}
        <path
          d="M210 104 C178 148, 146 190, 114 236 C154 228, 180 242, 210 238 C240 242, 266 228, 306 236 C274 190, 242 148, 210 104 Z"
          fill="url(#pineMid)"
        />
        {/* Tier 1 (Crown) */}
        <path
          d="M210 68 C188 102, 166 134, 144 168 C172 162, 190 172, 210 170 C230 172, 248 162, 276 168 C254 134, 232 102, 210 68 Z"
          fill="url(#pineLight)"
        />

        {/* Delicate Snow Dusting on Bough Edges */}
        <g fill="#f8fafc" opacity="0.22">
          <path d="M144 168 Q176 158 210 166 Q244 158 276 168 Q242 166 210 171 Q178 166 144 168 Z" />
          <path d="M114 236 Q162 224 210 234 Q258 224 306 236 Q256 234 210 239 Q164 234 114 236 Z" />
          <path d="M88 302 Q148 288 210 300 Q272 288 332 302 Q270 300 210 305 Q150 300 88 302 Z" />
          <path d="M62 368 Q134 352 210 366 Q286 352 358 368 Q284 366 210 373 Q136 366 62 368 Z" />
          <path d="M38 432 Q124 416 210 432 Q296 416 382 432 Q294 432 210 439 Q126 432 38 432 Z" />
        </g>

        {/* Warm Micro Fairy Lights (subtle, built into the empty tree) */}
        {microLights.map((pt, i) => (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r="5.5" fill="#fde68a" opacity="0.24" />
            <circle cx={pt.x} cy={pt.y} r="2" fill="#fffbeb" opacity="0.92" />
          </g>
        ))}

        {/* Luminous Champagne Gold Star Topper */}
        <circle cx="210" cy="48" r="36" fill="url(#topStarGlow)" />
        <polygon
          points="210,18 217,39 239,39 221,52 228,73 210,60 192,73 199,52 181,39 203,39"
          fill="#fde68a"
          stroke="#ffffff"
          strokeWidth="1.5"
        />

        {/* Wish Ornaments — Tree starts EMPTY and fills up as wishes are posted */}
        {wishes.map((wish, idx) => {
          const { x, y } = getOrnamentCoords(idx, wishes.length);
          const colorKey = ORNAMENT_PALETTES[wish.color] ? wish.color : 'crimson';
          const isStar = wish.ornament === 'star';

          return (
            <g
              key={wish.id}
              className="tree-ornament-btn"
              onClick={() => onSelectWish(wish)}
            >
              {/* Delicate gold hanging thread */}
              <line
                x1={x}
                y1={y - 20}
                x2={x}
                y2={y - 10}
                stroke="#fde68a"
                strokeWidth="1.2"
                opacity="0.85"
              />

              {isStar ? (
                <polygon
                  points={`${x},${y - 11} ${x + 3.2},${y - 3.5} ${x + 11},${y - 3.5} ${x + 4.8},${y + 1.5} ${x + 7},${y + 9.5} ${x},${y + 4.8} ${x - 7},${y + 9.5} ${x - 4.8},${y + 1.5} ${x - 11},${y - 3.5} ${x - 3.2},${y - 3.5}`}
                  fill={`url(#bauble-${colorKey})`}
                  stroke="#fffbeb"
                  strokeWidth="1"
                />
              ) : (
                <>
                  {/* Gold ornament cap */}
                  <rect
                    x={x - 3}
                    y={y - 12.5}
                    width="6"
                    height="3.5"
                    rx="1"
                    fill="#fde68a"
                  />
                  {/* 3D Shaded Glass Bauble */}
                  <circle
                    cx={x}
                    cy={y}
                    r="10.5"
                    fill={`url(#bauble-${colorKey})`}
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="0.8"
                  />
                  {/* Specular glass reflection */}
                  <ellipse
                    cx={x - 3.5}
                    cy={y - 3.8}
                    rx="2.8"
                    ry="1.6"
                    transform={`rotate(-25 ${x - 3.5} ${y - 3.8})`}
                    fill="#ffffff"
                    opacity="0.68"
                  />
                </>
              )}

              <title>
                {wish.shuttleName ? `${wish.shuttleName} Shuttle • ` : ''}
                Wish from {wish.author} (Click to read)
              </title>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
