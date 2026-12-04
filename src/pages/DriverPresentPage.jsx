import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Printer } from 'lucide-react';
import { ORNAMENTS, SHUTTLES } from '../data/shuttles';

export function DriverPresentPage() {
  const { shuttleId } = useParams();
  const shuttle = SHUTTLES[shuttleId] || SHUTTLES.panadura;

  const [wishes, setWishes] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch(`/api/wishes/${shuttle.id}`)
      .then((res) => res.json())
      .then((data) => {
        setWishes(data.wishes || []);
        setIndex(0);
      })
      .catch(() => {});
  }, [shuttle.id]);

  const handlePrev = () => {
    if (wishes.length <= 1) return;
    setIndex((i) => (i - 1 + wishes.length) % wishes.length);
  };

  const handleNext = () => {
    if (wishes.length <= 1) return;
    setIndex((i) => (i + 1) % wishes.length);
  };

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [wishes.length]);

  const current = wishes[index];
  const emoji = current
    ? ORNAMENTS.find((o) => o.id === current.ornament)?.emoji || '🎄'
    : '🎄';

  return (
    <div>
      <header className="topbar no-print">
        <Link to={`/shuttle/${shuttle.id}`} className="btn btn-ghost">
          <ArrowLeft size={17} />
          <span>Back to {shuttle.name}</span>
        </Link>
        <div className="nav-actions">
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
        <div className="hero-badge">Driver Appreciation Keepsake</div>
        <h1 className="festive-font">Thank You, {shuttle.name} Uncle!</h1>
        <p>
          {wishes.length} heartfelt Christmas wishes from your SLIIT students
        </p>
      </section>

      {current ? (
        <div className="present-stage no-print">
          <div style={{ fontSize: '2.6rem' }}>{emoji}</div>
          <div className="wish-recipient" style={{ marginTop: 10, display: 'inline-block' }}>
            To: {current.recipient}
          </div>
          <p className="present-quote">“{current.message}”</p>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--blue-primary)' }}>
            — {current.author} {current.batch ? `(${current.batch})` : ''}
          </div>

          <div className="present-nav">
            <button
              type="button"
              className="present-arrow-btn"
              onClick={handlePrev}
              disabled={wishes.length <= 1}
              aria-label="Previous wish"
            >
              <ChevronLeft size={20} />
              <span>Prev</span>
            </button>
            <span className="present-counter">
              {index + 1} / {wishes.length}
            </span>
            <button
              type="button"
              className="present-arrow-btn"
              onClick={handleNext}
              disabled={wishes.length <= 1}
              aria-label="Next wish"
            >
              <span>Next</span>
              <ChevronRight size={20} />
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
