import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Printer } from 'lucide-react';
import { CARD_COLORS, ORNAMENTS, SHUTTLES } from '../data/shuttles';
import { subscribeShuttleWishes } from '../lib/firebase';

export function DriverPresentPage() {
  const { shuttleId } = useParams();
  const shuttle = SHUTTLES[shuttleId] || SHUTTLES.panadura;

  const [wishes, setWishes] = useState([]);
  const [index, setIndex] = useState(0);
  const stripRef = useRef(null);

  useEffect(() => {
    const strip = stripRef.current;
    const activeCard = strip?.children?.[index];
    if (!strip || !activeCard) return;
    const targetLeft =
      activeCard.offsetLeft - (strip.clientWidth - activeCard.offsetWidth) / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [index, wishes.length]);

  useEffect(() => {
    setIndex(0);
    const unsubscribe = subscribeShuttleWishes(shuttle.id, (list) => {
      setWishes(list);
    });
    return () => unsubscribe();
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
  const getEmoji = (id) => ORNAMENTS.find((o) => o.id === id)?.emoji || '🎄';
  const getCardTheme = (id) =>
    CARD_COLORS.find((c) => c.id === id) || CARD_COLORS[1];
  const emoji = current ? getEmoji(current.ornament) : '🎄';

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

      <section className="hero no-print" style={{ marginBottom: 16 }}>
        <div className="hero-badge">Driver Appreciation Keepsake</div>
        <h1 className="festive-font">Thank You, {shuttle.name} Uncle!</h1>
        <p>
          {wishes.length} heartfelt Christmas wishes from your SLIIT students
        </p>
      </section>

      {/* Festive Christmas Keepsake Header (Print Only) */}
      <section className="print-only print-keepsake-header">
        <div className="print-keepsake-ornaments">🎄 ❄️ ⭐ 🎅 ⭐ ❄️ 🎄</div>
        <div className="print-keepsake-pill">
          SLIIT Shuttle Christmas Keepsake • {shuttle.route}
        </div>
        <h1 className="festive-font print-keepsake-title">
          Thank You, {shuttle.name} Uncle!
        </h1>
        <p className="print-keepsake-sub">
          {wishes.length} heartfelt Christmas wishes &amp; gratitude from your SLIIT students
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

      {/* Screen Single-Row Horizontal Strip with Arrows */}
      {wishes.length > 0 && (
        <section className="keepsake-strip-section no-print" style={{ marginTop: 32 }}>
          <div className="keepsake-strip-header">
            <h2 style={{ margin: 0 }}>All Wishes ({wishes.length})</h2>
            <div className="keepsake-strip-arrows">
              <button
                type="button"
                className="strip-arrow-btn"
                onClick={handlePrev}
                disabled={wishes.length <= 1}
                aria-label="Previous wish"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="strip-arrow-btn"
                onClick={handleNext}
                disabled={wishes.length <= 1}
                aria-label="Next wish"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="keepsake-strip" ref={stripRef}>
            {wishes.map((w, idx) => {
              const theme = getCardTheme(w.color);
              const initial = (w.author || 'A').trim().charAt(0).toUpperCase();
              const isActive = idx === index;
              return (
                <div
                  key={w.id}
                  className={`wish-card keepsake-strip-card ${isActive ? 'active' : ''}`}
                  style={{
                    '--card-accent': theme.hex,
                    '--card-border': theme.border,
                  }}
                  onClick={() => setIndex(idx)}
                >
                  <div className="wish-card-body">
                    <div className="wish-card-top">
                      <span className="wish-recipient">To: {w.recipient}</span>
                      <span className="wish-ornament-badge" aria-hidden="true">
                        {getEmoji(w.ornament)}
                      </span>
                    </div>
                    <p className="wish-message">{w.message}</p>
                  </div>
                  <div className="wish-footer">
                    <div className="wish-author-wrap">
                      <span className="wish-author-avatar" aria-hidden="true">
                        {initial}
                      </span>
                      <div>
                        <div className="wish-author">{w.author}</div>
                        {w.batch && <div className="wish-batch">{w.batch}</div>}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Printable Keepsake Grid (Print Only — shows all wishes neatly on paper) */}
      <section className="keepsake-section print-only">
        <div className="wishes-list keepsake-grid">
          {wishes.map((w) => {
            const theme = getCardTheme(w.color);
            const initial = (w.author || 'A').trim().charAt(0).toUpperCase();
            return (
              <div
                key={w.id}
                className="wish-card keepsake-card"
                style={{
                  '--card-accent': theme.hex,
                  '--card-border': theme.border,
                }}
              >
                <div className="wish-card-body">
                  <div className="wish-card-top">
                    <span className="wish-recipient">To: {w.recipient}</span>
                    <span className="wish-ornament-badge" aria-hidden="true">
                      {getEmoji(w.ornament)}
                    </span>
                  </div>
                  <p className="wish-message">{w.message}</p>
                </div>
                <div className="wish-footer">
                  <div className="wish-author-wrap">
                    <span className="wish-author-avatar" aria-hidden="true">
                      {initial}
                    </span>
                    <div>
                      <div className="wish-author">{w.author}</div>
                      {w.batch && <div className="wish-batch">{w.batch}</div>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="print-only print-keepsake-footer">
        ✨ Merry Christmas &amp; a Safe, Happy New Year! — {shuttle.name} Family ✨
      </footer>
    </div>
  );
}
