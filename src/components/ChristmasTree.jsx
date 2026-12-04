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
  const rowStep = Math.max(radius * 2.5, 22);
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

export function ChristmasTree({ wishes, onSelectWish }) {
  const { slots, radius, fontSize, strokeWidth } = getTreeLayout(wishes.length);
  const displayed = wishes.slice(0, slots.length);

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
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#f5c451" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="treeGrad1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e6b4b" />
            <stop offset="100%" stopColor="#0f4430" />
          </linearGradient>
          <linearGradient id="treeGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#17593e" />
            <stop offset="100%" stopColor="#0c3827" />
          </linearGradient>
        </defs>

        {/* Star glow */}
        <circle cx="180" cy="48" r="38" fill="url(#starGlow)" />

        {/* Trunk */}
        <rect x="158" y="368" width="44" height="44" rx="6" fill="#6b3e26" />
        <rect x="158" y="368" width="44" height="8" fill="#4f2d1b" />

        {/* Tree tiers */}
        <polygon points="180,190 42,374 318,374" fill="url(#treeGrad2)" />
        <polygon points="180,130 68,290 292,290" fill="url(#treeGrad1)" />
        <polygon points="180,70 100,200 260,200" fill="url(#treeGrad1)" />

        {/* Garland curves */}
        <path
          d="M 118 175 Q 180 202 242 175"
          fill="none"
          stroke="#f5c451"
          strokeWidth="2.5"
          strokeDasharray="4 6"
          opacity="0.7"
        />
        <path
          d="M 88 258 Q 180 295 272 258"
          fill="none"
          stroke="#f5c451"
          strokeWidth="2.5"
          strokeDasharray="4 6"
          opacity="0.7"
        />
        <path
          d="M 60 342 Q 180 380 300 342"
          fill="none"
          stroke="#f5c451"
          strokeWidth="2.5"
          strokeDasharray="4 6"
          opacity="0.7"
        />

        {/* Top Star */}
        <polygon
          points="180,22 188,42 210,42 192,55 199,76 180,63 161,76 168,55 150,42 172,42"
          fill="#f5c451"
          stroke="#fef3c7"
          strokeWidth="1.5"
        />

        {/* Gift boxes at base */}
        <g transform="translate(86, 382)">
          <rect width="38" height="30" rx="4" fill="#b91c1c" />
          <rect x="16" width="6" height="30" fill="#f5c451" />
          <rect y="12" width="38" height="6" fill="#f5c451" />
        </g>
        <g transform="translate(232, 386)">
          <rect width="42" height="26" rx="4" fill="#1d4ed8" />
          <rect x="18" width="6" height="26" fill="#fef3c7" />
          <rect y="10" width="42" height="6" fill="#fef3c7" />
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
                fill="rgba(7, 25, 19, 0.85)"
                stroke={ringColor}
                strokeWidth={strokeWidth}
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
