import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, Printer } from 'lucide-react';
import { ORNAMENTS, SHUTTLES } from '../data/shuttles';

export function DriverPresentPage() {
  const { shuttleId } = useParams();
  const shuttle = SHUTTLES[shuttleId] || SHUTTLES.panadura;

  const [wishes, setWishes] = useState([]);
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    fetch(`/api/wishes/${shuttle.id}`)
      .then((res) => res.json())
      .then((data) => {
        setWishes(data.wishes || []);
        setIndex(0);
      })
      .catch(() => {});
  }, [shuttle.id]);

  useEffect(() => {
    if (!autoPlay || wishes.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % wishes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay, wishes.length]);

  const current = wishes[index];
  const emoji = current
    ? ORNAMENTS.find((o) => o.id === current.ornament)?.emoji || '🎄'
    : '🎄';

  return (
    <div className="page-container">
      <header className="topbar no-print">
        <Link to={`/shuttle/${shuttle.id}`} className="btn btn-ghost">
          <ArrowLeft size={17} />
          <span>Back to {shuttle.name}</span>
        </Link>
        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setAutoPlay((p) => !p)}
          >
            {autoPlay ? <Pause size={17} /> : <Play size={17} />}
            <span>{autoPlay ? 'Pause Slideshow' : 'Auto Play'}</span>
          </button>
          <button
            type="button"
            className="btn btn-gold"
            onClick={() => window.print()}
          >
            <Printer size={17} />
            <span>Print Keepsake</span>
          </button>
        </div>
      </header>

      <section className="hero" style={{ marginBottom: 16 }}>
        <div className="hero-badge">Wishes to our Santa • Keepsake</div>
        <h1 className="festive-font">Wishes to our Santa 🎅</h1>
        <p>
          Thank you, <strong>{shuttle.name} Uncle</strong> — {wishes.length}{' '}
          heartfelt Christmas wishes from your SLIIT students
        </p>
      </section>

      {current ? (
        <div className="present-stage no-print">
          <div style={{ fontSize: '2.6rem' }}>{emoji}</div>
          <div className="wish-recipient" style={{ marginTop: 10, display: 'inline-block' }}>
            To: {current.recipient}
          </div>
          <p className="present-quote">“{current.message}”</p>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--gold)' }}>
            — {current.author} {current.batch ? `(${current.batch})` : ''}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              marginTop: 26,
            }}
          >
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() =>
                setIndex((i) => (i - 1 + wishes.length) % wishes.length)
              }
            >
              <ChevronLeft size={18} />
              <span>Prev</span>
            </button>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {index + 1} / {wishes.length}
            </span>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setIndex((i) => (i + 1) % wishes.length)}
            >
              <span>Next</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div className="present-stage">
          <p>No wishes yet for {shuttle.name}.</p>
        </div>
      )}

      {/* Printable Keepsake Grid (visible when printing or scrolling below) */}
      <section style={{ marginTop: 36 }}>
        <h2 style={{ marginBottom: 14 }}>All Wishes Keepsake</h2>
        <div className="wishes-list">
          {wishes.map((w) => (
            <div key={w.id} className="wish-card">
              <div>
                <div className="wish-card-top">
                  <span className="wish-recipient">To: {w.recipient}</span>
                  <span>
                    {ORNAMENTS.find((o) => o.id === w.ornament)?.emoji || '🎄'}
                  </span>
                </div>
                <p className="wish-message">{w.message}</p>
              </div>
              <div className="wish-footer">
                <span className="wish-author">
                  {w.author} {w.batch ? `• ${w.batch}` : ''}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
