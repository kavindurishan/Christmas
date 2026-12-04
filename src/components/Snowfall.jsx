import React, { useMemo } from 'react';

export function Snowfall() {
  const flakes = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: `${(i * 4.3 + (i % 3) * 2) % 100}%`,
      delay: `${(i * 0.7) % 10}s`,
      duration: `${8 + (i % 6) * 2}s`,
      size: `${6 + (i % 4) * 3}px`,
      opacity: 0.25 + (i % 5) * 0.12,
    }));
  }, []);

  return (
    <>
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
