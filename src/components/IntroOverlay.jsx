import React, { useEffect, useState } from 'react';

export function IntroOverlay() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('sliit_xmas_intro_seen');
    } catch {
      return true;
    }
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const fadeTimer = setTimeout(() => setFading(true), 1950);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('sliit_xmas_intro_seen', '1');
      } catch {
        // ignore storage errors
      }
    }, 2400);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  function handleSkip() {
    setFading(true);
    setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('sliit_xmas_intro_seen', '1');
      } catch {
        // ignore
      }
    }, 250);
  }

  if (!visible) return null;

  return (
    <div
      className={`intro-overlay no-print ${fading ? 'intro-fading' : ''}`}
      role="dialog"
      aria-label="Christmas Intro"
    >
      <div className="intro-snowflake-iris" aria-hidden="true">
        <svg
          width="116"
          height="116"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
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
      </div>

      <div className="intro-caption">
        <div className="intro-title festive-font">
          Wishes to our <span className="text-gold">Santa</span>
        </div>
        <div className="intro-sub">SLIIT Shuttles Christmas 2026</div>
      </div>

      <button type="button" className="intro-skip-btn" onClick={handleSkip}>
        Skip →
      </button>
    </div>
  );
}
