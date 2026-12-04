import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bus, QrCode, Sparkles, TreePine, ArrowRight } from 'lucide-react';
import { SHUTTLES } from '../data/shuttles';

export function HomePage() {
  const [counts, setCounts] = useState({ panadura: 0, negombo: 0 });

  useEffect(() => {
    fetch('/api/shuttles')
      .then((res) => res.json())
      .then((data) => {
        setCounts({
          panadura: data?.panadura?.count ?? 0,
          negombo: data?.negombo?.count ?? 0,
        });
      })
      .catch(() => {});
  }, []);

  const shuttleList = [SHUTTLES.panadura, SHUTTLES.negombo];

  return (
    <div>
      <header className="topbar">
        <div className="brand-pill">
          <Bus size={16} />
          <span>SLIIT Shuttles • Wishes to our Santa</span>
        </div>
        <div className="nav-actions">
          <Link to="/qr" className="btn btn-ghost">
            <QrCode size={17} />
            <span>QR Posters</span>
          </Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>Spread Festive Cheer on Your Ride</span>
        </div>
        <h1 className="festive-font">Wishes to our Santa 🎅</h1>
        <p>
          Select your shuttle below to hang a Christmas wish on the tree for our{' '}
          <strong>Shuttle Santa (Driver Uncle), Helper &amp; Friends</strong>.
        </p>
      </section>

      <section className="shuttle-grid">
        {shuttleList.map((shuttle) => (
          <Link
            key={shuttle.id}
            to={`/shuttle/${shuttle.id}`}
            className="shuttle-card"
          >
            <div>
              <div className="shuttle-card-top">
                <div
                  className="shuttle-icon"
                  style={{ background: shuttle.badgeBg, color: shuttle.accent }}
                >
                  🚌
                </div>
                <span className="wish-count-pill">
                  🎄 {counts[shuttle.id]} Wishes
                </span>
              </div>
              <h2>{shuttle.name}</h2>
              <div className="shuttle-route" style={{ color: shuttle.accent }}>
                {shuttle.route}
              </div>
              <div className="shuttle-tagline">{shuttle.tagline}</div>
              <p className="shuttle-desc">{shuttle.description}</p>
            </div>

            <div className="btn btn-gold" style={{ width: '100%' }}>
              <TreePine size={18} />
              <span>Open {shuttle.name} Tree</span>
              <ArrowRight size={17} />
            </div>
          </Link>
        ))}
      </section>

      <section className="qr-promo-card">
        <div>
          <h3>Want students on the bus to scan &amp; wish?</h3>
          <p>
            Generate printable QR Code posters for the Panadura &amp; Negombo
            shuttles to stick inside the buses.
          </p>
        </div>
        <Link to="/qr" className="btn btn-primary">
          <QrCode size={18} />
          <span>Get Printable QR Posters</span>
        </Link>
      </section>
    </div>
  );
}
