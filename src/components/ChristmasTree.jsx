import React from 'react';
import { CARD_COLORS, ORNAMENTS } from '../data/shuttles';

// Balanced (x, y) coordinates inside the SVG tree (viewBox 0 0 360 440)
const ORNAMENT_SLOTS = [
  { x: 180, y: 122 },
  { x: 148, y: 165 },
  { x: 212, y: 168 },
  { x: 125, y: 218 },
  { x: 180, y: 205 },
  { x: 235, y: 218 },
  { x: 105, y: 274 },
  { x: 158, y: 262 },
  { x: 208, y: 264 },
  { x: 256, y: 276 },
  { x: 88, y: 332 },
  { x: 138, y: 324 },
  { x: 184, y: 314 },
  { x: 230, y: 326 },
  { x: 274, y: 334 },
  { x: 116, y: 356 },
  { x: 166, y: 354 },
  { x: 244, y: 356 },
];

export function ChristmasTree({ wishes, onSelectWish, showShuttleTags = false }) {
  const displayed = wishes.slice(0, ORNAMENT_SLOTS.length);

  const getEmoji = (ornamentId) =>
    ORNAMENTS.find((o) => o.id === ornamentId)?.emoji || '🎄';

  const getColor = (colorId) =>
    CARD_COLORS.find((c) => c.id === colorId)?.border || '#c81e2b';

  return (
    <div>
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
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="treeGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b91c1c" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>
            <linearGradient id="treeGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
          </defs>

          {/* Soft snow base */}
          <ellipse cx="180" cy="414" rx="135" ry="16" fill="#fee2e2" />

          {/* Star glow */}
          <circle cx="180" cy="48" r="38" fill="url(#starGlow)" />

          {/* Trunk */}
          <rect x="160" y="368" width="40" height="44" rx="6" fill="#78350f" />

          {/* Red & White Styled Tree Tiers */}
          <polygon points="180,190 42,374 318,374" fill="url(#treeGrad1)" />
          <polygon points="180,130 68,290 292,290" fill="url(#treeGrad2)" />
          <polygon points="180,70 100,200 260,200" fill="url(#treeGrad1)" />

          {/* Snow-white ribbon garlands */}
          <path
            d="M 116 176 Q 180 205 244 176"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeDasharray="6 6"
            opacity="0.92"
          />
          <path
            d="M 86 258 Q 180 295 274 258"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeDasharray="6 6"
            opacity="0.92"
          />
          <path
            d="M 58 342 Q 180 380 302 342"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeDasharray="6 6"
            opacity="0.92"
          />

          {/* Top Star */}
          <polygon
            points="180,22 188,42 210,42 192,55 199,76 180,63 161,76 168,55 150,42 172,42"
            fill="#fbbf24"
            stroke="#ffffff"
            strokeWidth="2"
          />

          {/* Red & White Gift boxes at base */}
          <g transform="translate(86, 382)">
            <rect width="38" height="30" rx="5" fill="#ffffff" stroke="#c81e2b" strokeWidth="2" />
            <rect x="16" width="6" height="30" fill="#c81e2b" />
            <rect y="12" width="38" height="6" fill="#c81e2b" />
          </g>
          <g transform="translate(232, 386)">
            <rect width="42" height="26" rx="5" fill="#c81e2b" stroke="#ffffff" strokeWidth="2" />
            <rect x="18" width="6" height="26" fill="#ffffff" />
            <rect y="10" width="42" height="6" fill="#ffffff" />
          </g>

          {/* Interactive Wish Ornaments */}
          {displayed.map((wish, idx) => {
            const pos = ORNAMENT_SLOTS[idx];
            const ringColor = getColor(wish.color);
            return (
              <g
                key={wish.id}
                className="ornament-btn"
                onClick={() => onSelectWish(wish)}
              >
                <line
                  x1={pos.x}
                  y1={pos.y - 22}
                  x2={pos.x}
                  y2={pos.y - 12}
                  stroke="#ffffff"
                  strokeWidth="1.8"
                />
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="17"
                  fill="#ffffff"
                  stroke={ringColor}
                  strokeWidth="2.5"
                />
                <text
                  x={pos.x}
                  y={pos.y + 6}
                  textAnchor="middle"
                  fontSize="16"
                >
                  {getEmoji(wish.ornament)}
                </text>
                {showShuttleTags && wish.shuttleName && (
                  <g transform={`translate(${pos.x}, ${pos.y + 22})`}>
                    <rect
                      x="-24"
                      y="-7"
                      width="48"
                      height="13"
                      rx="6.5"
                      fill={wish.shuttleId === 'panadura' ? '#991b1b' : '#ffffff'}
                      stroke="#991b1b"
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="2.5"
                      textAnchor="middle"
                      fontSize="7.5"
                      fontWeight="700"
                      fill={wish.shuttleId === 'panadura' ? '#ffffff' : '#991b1b'}
                    >
                      {wish.shuttleName}
                    </text>
                  </g>
                )}
                <title>
                  {wish.shuttleName ? `[${wish.shuttleName}] ` : ''}Wish from {wish.author} — Click to read
                </title>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Clickable Wish Tag Pills */}
      {wishes.length > 0 && (
        <div className="tree-tags-cloud">
          {wishes.slice(0, 12).map((wish) => (
            <button
              key={wish.id}
              type="button"
              className="wish-tag-pill"
              onClick={() => onSelectWish(wish)}
            >
              <span>{getEmoji(wish.ornament)}</span>
              {showShuttleTags && wish.shuttleName && (
                <span className="wish-tag-shuttle">{wish.shuttleName}</span>
              )}
              <span>{wish.author}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
