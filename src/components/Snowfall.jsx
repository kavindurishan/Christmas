import React, { useMemo } from 'react';

function SnowflakeIcon({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
      <polyline points="9.5 4.5 12 7 14.5 4.5" />
      <polyline points="9.5 19.5 12 17 14.5 19.5" />
      <polyline points="4.5 9.5 7 12 4.5 14.5" />
      <polyline points="19.5 9.5 17 12 19.5 14.5" />
    </svg>
  );
}

export function Snowfall() {
  const flakes = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: `${(i * 3.7 + (i % 4) * 2) % 98}%`,
      delay: `${(i * 0.65) % 10}s`,
      duration: `${9 + (i % 6) * 2.2}s`,
      size: 12 + (i % 4) * 4,
      opacity: 0.28 + (i % 5) * 0.12,
    }));
  }, []);

  return (
    <div className="snow-container no-print" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: f.left,
            animationDelay: f.delay,
            animationDuration: f.duration,
            opacity: f.opacity,
          }}
        >
          <SnowflakeIcon size={f.size} />
        </span>
      ))}
    </div>
  );
}
