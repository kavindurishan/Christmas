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
        {/* Photorealistic Full Moon */}
        <img
          src="/real-moon.jpg"
          alt=""
          className="sky-moon-real"
        />

        {stars.map((s) => (
          <span
            key={s.id}
            className="sky-star"
            style={{ left: s.left, top: s.top, animationDelay: s.delay }}
          />
        ))}

        {/* Photorealistic Real Reindeer & Santa Sleigh */}
        <img
          src="/santa-reindeer.jpg"
          alt=""
          className="sky-sleigh-wrap"
        />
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
