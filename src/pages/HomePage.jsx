import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SHUTTLES } from '../data/shuttles';

function getChristmasCountdownParts() {
  const now = new Date();
  const target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  if (now > target) {
    target.setFullYear(target.getFullYear() + 1);
  }
  const diff = Math.max(0, target.getTime() - now.getTime());
  return {
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
    hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
    mins: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'),
    secs: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
  };
}

export function HomePage() {
  const [counts, setCounts] = useState({ panadura: 0, negombo: 0 });
  const [previews, setPreviews] = useState({ panadura: null, negombo: null });
  const [countdown, setCountdown] = useState(getChristmasCountdownParts);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getChristmasCountdownParts());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch('/api/shuttles', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        setCounts({
          panadura: data?.panadura?.count ?? 0,
          negombo: data?.negombo?.count ?? 0,
        });
      })
      .catch(() => {});

    Promise.all([
      fetch('/api/wishes/panadura', { cache: 'no-store' }).then((r) => r.json()).catch(() => null),
      fetch('/api/wishes/negombo', { cache: 'no-store' }).then((r) => r.json()).catch(() => null),
    ]).then(([pan, neg]) => {
      setPreviews({
        panadura: pan?.wishes?.[0] || null,
        negombo: neg?.wishes?.[0] || null,
      });
    });
  }, []);

  const shuttleList = [SHUTTLES.panadura, SHUTTLES.negombo];

  return (
    <div>
      {/* Festive Christmas Countdown Tiles at Top Center */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
        <div className="xmas-countdown-wrap" aria-label="Countdown to Christmas">
          <div className="xmas-countdown-title">
            <span>🎄</span>
            <span>Countdown to Christmas</span>
            <span>✨</span>
          </div>
          <div className="xmas-countdown-grid">
            <div className="xmas-time-box">
              <div className="xmas-time-num">{countdown.days}</div>
              <div className="xmas-time-label">Days</div>
            </div>
            <span className="xmas-time-sep">:</span>
            <div className="xmas-time-box">
              <div className="xmas-time-num">{countdown.hours}</div>
              <div className="xmas-time-label">Hrs</div>
            </div>
            <span className="xmas-time-sep">:</span>
            <div className="xmas-time-box">
              <div className="xmas-time-num">{countdown.mins}</div>
              <div className="xmas-time-label">Mins</div>
            </div>
            <span className="xmas-time-sep">:</span>
            <div className="xmas-time-box">
              <div className="xmas-time-num">{countdown.secs}</div>
              <div className="xmas-time-label">Secs</div>
            </div>
          </div>
        </div>
      </div>

      <section className="hero" style={{ marginTop: 0 }}>
        <h1 className="festive-font" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <span>
            Wishes to our <span className="text-gold">Santa</span>
          </span>
          <img
            src="/santa-icon.png"
            alt="Santa"
            style={{ width: '0.95em', height: '0.95em', objectFit: 'contain' }}
          />
        </h1>
        <div className="hero-subbrand">SLIIT Shuttles Christmas 2026</div>
        <p>
          Select your shuttle below to hang a Christmas wish on the tree for our{' '}
          <strong>Driver Uncle, Helper &amp; Shuttle Friends</strong>.
        </p>
      </section>

      <section className="shuttle-grid">
        {shuttleList.map((shuttle) => {
          const latest = previews[shuttle.id];
          return (
            <Link
              key={shuttle.id}
              to={`/shuttle/${shuttle.id}`}
              className="shuttle-card"
            >
              <div>
                <div className="shuttle-card-top" style={{ marginBottom: 8 }}>
                  <h2 style={{ margin: 0 }}>{shuttle.name}</h2>
                  <span className="wish-count-pill">
                    🎄 {counts[shuttle.id]} Wishes
                  </span>
                </div>
                <div className="shuttle-route">{shuttle.route}</div>
                <p className="shuttle-desc">{shuttle.description}</p>

                {latest && (
                  <div className="latest-preview">
                    <div className="latest-preview-label">
                      Latest from {latest.author}
                    </div>
                    <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      “{latest.message}”
                    </div>
                  </div>
                )}
              </div>

              <div className="btn btn-primary" style={{ width: '100%' }}>
                <img
                  src="/button-tree.png"
                  alt=""
                  style={{
                    width: 20,
                    height: 20,
                    objectFit: 'contain',
                    filter: 'brightness(0) invert(1)',
                  }}
                />
                <span>Open {shuttle.name} Tree</span>
                <ArrowRight size={17} />
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
