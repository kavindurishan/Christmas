import React from 'react';
import { CARD_COLORS, ORNAMENTS } from '../data/shuttles';

function getHalfWidthAtY(y) {
  if (y <= 198) {
    return Math.max(0, ((y - 70) / 130) * 80);
  }
  if (y <= 288) {
    return Math.max(0, ((y - 130) / 160) * 112);
  }
  return Math.max(0, ((y - 190) / 184) * 138);
}

function buildSlotsForRadius(count, radius) {
  const slots = [];
  const minSpacing = radius * 2.35;
  const rowStep = Math.max(radius * 2.5, 14);
  let y = 114;

  while (slots.length < count && y <= 360) {
    const usableHalf = Math.max(0, getHalfWidthAtY(y) - radius - 8);
    const maxInRow =
      usableHalf < radius
        ? 1
        : Math.floor((usableHalf * 2) / minSpacing) + 1;
    const inRow = Math.min(maxInRow, count - slots.length);

    if (inRow === 1) {
      slots.push({ x: 180, y });
    } else {
      const span = Math.min(usableHalf, ((inRow - 1) * minSpacing) / 2);
      const step = (span * 2) / (inRow - 1);
      for (let i = 0; i < inRow; i++) {
        slots.push({ x: 180 - span + i * step, y });
      }
    }
    y += rowStep;
  }

  return slots;
}

function getTreeLayout(count) {
  if (count === 0) {
    return { slots: [], radius: 14.5, fontSize: 15, strokeWidth: 2.4 };
  }

  let radius = 14.5;
  if (count > 45) radius = 8.2;
  else if (count > 26) radius = 9.5;
  else if (count > 14) radius = 11.5;

  let slots = buildSlotsForRadius(count, radius);
  while (slots.length < count && radius > 5.5) {
    radius = Number((radius * 0.88).toFixed(2));
    slots = buildSlotsForRadius(count, radius);
  }

  return {
    slots,
    radius,
    fontSize: Number((radius * 1.04).toFixed(1)),
    strokeWidth: Number(Math.max(1.2, radius * 0.16).toFixed(2)),
  };
}

const FAIRY_LIGHTS = [
  // Top garland
  { x: 126, y: 179, color: '#fde68a', delay: '0s' },
  { x: 152, y: 189, color: '#fda4af', delay: '0.4s' },
  { x: 180, y: 192, color: '#6ee7b7', delay: '0.8s' },
  { x: 208, y: 189, color: '#bae6fd', delay: '1.2s' },
  { x: 234, y: 179, color: '#fde68a', delay: '0.2s' },
  // Middle garland
  { x: 96, y: 263, color: '#fda4af', delay: '0.6s' },
  { x: 128, y: 274, color: '#fde68a', delay: '1.1s' },
  { x: 162, y: 280, color: '#bae6fd', delay: '0.3s' },
  { x: 198, y: 280, color: '#6ee7b7', delay: '0.9s' },
  { x: 232, y: 274, color: '#fde68a', delay: '1.4s' },
  { x: 264, y: 263, color: '#fda4af', delay: '0.5s' },
  // Bottom garland
  { x: 68, y: 346, color: '#fde68a', delay: '0.7s' },
  { x: 104, y: 357, color: '#6ee7b7', delay: '1.3s' },
  { x: 142, y: 363, color: '#fda4af', delay: '0.1s' },
  { x: 180, y: 365, color: '#fde68a', delay: '0.9s' },
  { x: 218, y: 363, color: '#bae6fd', delay: '0.4s' },
  { x: 256, y: 357, color: '#fde68a', delay: '1.0s' },
  { x: 292, y: 346, color: '#fda4af', delay: '0.2s' },
];

function getTimestamp(value) {
  if (!value) return 0;
  if (typeof value?.toMillis === 'function') return value.toMillis();
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? 0 : time;
}

export function ChristmasTree({ wishes, onSelectWish }) {
  const orderedWishes = [...wishes].sort((a, b) => {
    const diff = getTimestamp(a.createdAt) - getTimestamp(b.createdAt);
    if (diff !== 0) return diff;
    return String(a.id || '').localeCompare(String(b.id || ''));
  });

  const { slots, radius, fontSize, strokeWidth } = getTreeLayout(orderedWishes.length);
  const displayed = orderedWishes.slice(0, slots.length);

  const getEmoji = (ornamentId) =>
    ORNAMENTS.find((o) => o.id === ornamentId)?.emoji || '🎄';

  const getColor = (colorId) =>
    CARD_COLORS.find((c) => c.id === colorId)?.border || '#f5c451';

  return (
    <div className="tree-svg-wrap">
      <svg
        viewBox="0 0 360 440"
        width="100%"
        role="img"
        aria-label="Interactive Christmas Wish Tree"
      >
        <defs>
          <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="starBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="50%" stopColor="#fcd34d" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id="treeGrad1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#227c57" />
            <stop offset="65%" stopColor="#14533a" />
            <stop offset="100%" stopColor="#0c3a27" />
          </linearGradient>
          <linearGradient id="treeGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b6747" />
            <stop offset="65%" stopColor="#104430" />
            <stop offset="100%" stopColor="#092d1f" />
          </linearGradient>
          <linearGradient id="trunkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5a321d" />
            <stop offset="50%" stopColor="#7c472a" />
            <stop offset="100%" stopColor="#492715" />
          </linearGradient>
          <radialGradient id="snowBaseGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#fee2e2" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fecaca" stopOpacity="0" />
          </radialGradient>
          <filter id="softShadow" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#04150e" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* Snowy ground mound */}
        <ellipse cx="180" cy="414" rx="135" ry="18" fill="url(#snowBaseGrad)" opacity="0.35" />

        {/* Star aura */}
        <circle cx="180" cy="48" r="46" fill="url(#starGlow)" />

        {/* Trunk */}
        <rect x="159" y="366" width="42" height="48" rx="6" fill="url(#trunkGrad)" />
        <rect x="159" y="366" width="42" height="10" fill="#3a1e0f" opacity="0.45" />

        {/* Tree tiers (lush scalloped boughs with layered depth) */}
        <g filter="url(#softShadow)">
          <path
            d="M 180 186 L 320 368 Q 284 382 248 370 Q 214 384 180 372 Q 146 384 112 370 Q 76 382 40 368 Z"
            fill="url(#treeGrad2)"
          />
          <path
            d="M 40 368 Q 76 382 112 370 Q 146 384 180 372 Q 214 384 248 370 Q 284 382 320 368"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        <g filter="url(#softShadow)">
          <path
            d="M 180 126 L 294 284 Q 256 298 218 286 Q 180 298 142 286 Q 104 298 66 284 Z"
            fill="url(#treeGrad1)"
          />
          <path
            d="M 66 284 Q 104 298 142 286 Q 180 298 218 286 Q 256 298 294 284"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        <g filter="url(#softShadow)">
          <path
            d="M 180 68 L 262 196 Q 222 209 180 198 Q 138 209 98 196 Z"
            fill="url(#treeGrad1)"
          />
          <path
            d="M 98 196 Q 138 209 180 198 Q 222 209 262 196"
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Golden garland curves */}
        <path
          d="M 118 175 Q 180 204 242 175"
          fill="none"
          stroke="#fcd34d"
          strokeWidth="2"
          strokeDasharray="3 5"
          opacity="0.65"
        />
        <path
          d="M 88 258 Q 180 296 272 258"
          fill="none"
          stroke="#fcd34d"
          strokeWidth="2"
          strokeDasharray="3 5"
          opacity="0.65"
        />
        <path
          d="M 60 342 Q 180 382 300 342"
          fill="none"
          stroke="#fcd34d"
          strokeWidth="2"
          strokeDasharray="3 5"
          opacity="0.65"
        />

        {/* Twinkling fairy lights */}
        {FAIRY_LIGHTS.map((light, idx) => (
          <g
            key={idx}
            className="tree-fairy-light"
            style={{ animationDelay: light.delay }}
          >
            <circle cx={light.x} cy={light.y} r="5.5" fill={light.color} opacity="0.28" />
            <circle cx={light.x} cy={light.y} r="2.6" fill={light.color} />
          </g>
        ))}

        {/* Layered Radiant Top Star */}
        <g>
          <polygon
            points="180,20 189,41 212,41 193,54 200,76 180,63 160,76 167,54 148,41 171,41"
            fill="url(#starBody)"
            stroke="#fef3c7"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <polygon
            points="180,30 185,43 198,43 187,51 191,64 180,56 169,64 173,51 162,43 175,43"
            fill="#fef9c3"
            opacity="0.65"
          />
        </g>

        {/* Detailed Gift Boxes with Bows at Base */}
        <g transform="translate(80, 380)">
          <rect width="40" height="32" rx="5" fill="#b91c1c" />
          <rect x="0" y="0" width="40" height="8" rx="3" fill="#dc2626" />
          <rect x="17" width="6" height="32" fill="#fcd34d" />
          <rect y="14" width="40" height="5" fill="#fcd34d" />
          <circle cx="16" cy="-2" r="4" fill="none" stroke="#fcd34d" strokeWidth="2.2" />
          <circle cx="24" cy="-2" r="4" fill="none" stroke="#fcd34d" strokeWidth="2.2" />
        </g>
        <g transform="translate(124, 392)">
          <rect width="28" height="22" rx="4" fill="#047857" />
          <rect x="11" width="5" height="22" fill="#fef3c7" />
          <rect y="9" width="28" height="4" fill="#fef3c7" />
          <circle cx="11" cy="-2" r="3" fill="none" stroke="#fef3c7" strokeWidth="1.8" />
          <circle cx="16" cy="-2" r="3" fill="none" stroke="#fef3c7" strokeWidth="1.8" />
        </g>
        <g transform="translate(230, 384)">
          <rect width="44" height="28" rx="5" fill="#1d4ed8" />
          <rect x="0" y="0" width="44" height="7" rx="3" fill="#2563eb" />
          <rect x="19" width="6" height="28" fill="#fef3c7" />
          <rect y="12" width="44" height="5" fill="#fef3c7" />
          <circle cx="18" cy="-2" r="4" fill="none" stroke="#fef3c7" strokeWidth="2.2" />
          <circle cx="26" cy="-2" r="4" fill="none" stroke="#fef3c7" strokeWidth="2.2" />
        </g>

        {/* Interactive Wish Ornaments */}
        {displayed.map((wish, idx) => {
          const pos = slots[idx];
          const ringColor = getColor(wish.color);
          const stringLen = Math.max(5, radius * 0.45);
          return (
            <g
              key={wish.id}
              className="ornament-btn"
              onClick={() => onSelectWish(wish)}
            >
              <line
                x1={pos.x}
                y1={pos.y - radius - stringLen}
                x2={pos.x}
                y2={pos.y - radius + 2}
                stroke="#fde68a"
                strokeWidth={Math.max(1, strokeWidth * 0.65)}
              />
              <circle
                cx={pos.x}
                cy={pos.y}
                r={radius}
                fill="rgba(7, 25, 19, 0.88)"
                stroke={ringColor}
                strokeWidth={strokeWidth}
              />
              <circle
                cx={pos.x - radius * 0.28}
                cy={pos.y - radius * 0.28}
                r={Math.max(1.5, radius * 0.16)}
                fill="rgba(255, 255, 255, 0.25)"
              />
              <text
                x={pos.x}
                y={pos.y + fontSize * 0.36}
                textAnchor="middle"
                fontSize={fontSize}
              >
                {getEmoji(wish.ornament)}
              </text>
              <title>
                Wish from {wish.author} — Click to read
              </title>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
