import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CARD_COLORS, ORNAMENTS, RECIPIENTS } from '../data/shuttles';

export function WishModal({ shuttle, onClose, onCreated }) {
  const [recipient, setRecipient] = useState(RECIPIENTS[0]);
  const [author, setAuthor] = useState('');
  const [batch, setBatch] = useState('');
  const [ornament, setOrnament] = useState('star');
  const [color, setColor] = useState('crimson');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedWish, setSubmittedWish] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (message.trim().length < 3) {
      setError('Please write a short Christmas wish (at least 3 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/wishes/${shuttle.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author,
          isAnonymous: false,
          batch,
          recipient,
          message,
          ornament,
          color,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not post wish.');
        setSubmitting(false);
        return;
      }

      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#f5c451', '#d64545', '#34d399', '#ffffff'],
      });

      onCreated(data.wish);
      setSubmittedWish(data.wish);
      setSubmitting(false);
    } catch {
      setError('Network error. Please try again.');
      setSubmitting(false);
    }
  }

  if (submittedWish) {
    return (
      <div className="modal-backdrop" onClick={onClose}>
        <div
          className="santa-frameless-wrap"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Curved "Merry Christmas!" */}
          <svg
            viewBox="0 0 340 105"
            className="santa-curved-heading"
            role="img"
            aria-label="Merry Christmas!"
          >
            <defs>
              <path id="merryCurve" d="M 24 94 Q 170 14 316 94" fill="none" />
              <linearGradient id="merryGoldGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="50%" stopColor="#fcd34d" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
              <filter id="merryTextGlow" x="-15%" y="-25%" width="130%" height="150%">
                <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#f59e0b" floodOpacity="0.5" />
              </filter>
            </defs>
            <text
              className="festive-font"
              fontSize="44"
              fontWeight="700"
              fill="url(#merryGoldGrad)"
              filter="url(#merryTextGlow)"
              letterSpacing="1.5"
            >
              <textPath href="#merryCurve" startOffset="50%" textAnchor="middle">
                Merry Christmas!
              </textPath>
            </text>
          </svg>

          {/* Santa below the curved text */}
          <div className="santa-illustration-wrap" aria-hidden="true">
            <svg viewBox="0 0 140 130" width="150" height="138">
              <defs>
                <radialGradient id="santaAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="70" cy="65" r="58" fill="url(#santaAura)" />

              {/* Twinkling stars */}
              <path d="M20 30 L22 35 L27 37 L22 39 L20 44 L18 39 L13 37 L18 35 Z" fill="#fde68a" />
              <path d="M120 26 L122 31 L127 33 L122 35 L120 40 L118 35 L113 33 L118 31 Z" fill="#fde68a" />
              <circle cx="115" cy="78" r="2.5" fill="#fcd34d" />
              <circle cx="25" cy="82" r="2.5" fill="#fcd34d" />

              {/* Waving arm */}
              <g className="santa-wave-arm">
                <path
                  d="M 96 86 Q 114 74 116 58"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <circle cx="116" cy="56" r="7" fill="#ffffff" />
                <circle cx="116" cy="52" r="6" fill="#fecdd3" />
              </g>

              {/* Body */}
              <path d="M 38 118 C 38 88, 102 88, 102 118 Z" fill="#dc2626" />
              <rect x="64" y="92" width="12" height="26" fill="#ffffff" rx="2" />
              <rect x="40" y="106" width="60" height="7" fill="#1f2937" rx="2" />
              <rect x="64" y="104" width="12" height="11" fill="none" stroke="#fcd34d" strokeWidth="2.5" rx="2" />

              {/* Face */}
              <circle cx="70" cy="64" r="22" fill="#fed7aa" />
              <circle cx="57" cy="67" r="4" fill="#fb7185" opacity="0.55" />
              <circle cx="83" cy="67" r="4" fill="#fb7185" opacity="0.55" />
              <circle cx="62" cy="60" r="2.4" fill="#1f2937" />
              <circle cx="78" cy="60" r="2.4" fill="#1f2937" />
              <circle cx="63" cy="59" r="0.8" fill="#ffffff" />
              <circle cx="79" cy="59" r="0.8" fill="#ffffff" />

              {/* Beard & Mustache */}
              <path
                d="M 48 66 Q 48 96 70 98 Q 92 96 92 66 Q 82 76 70 76 Q 58 76 48 66 Z"
                fill="#ffffff"
              />
              <path
                d="M 56 68 Q 63 64 70 68 Q 77 64 84 68 Q 77 74 70 71 Q 63 74 56 68 Z"
                fill="#f8fafc"
              />
              <circle cx="70" cy="65" r="3.6" fill="#f43f5e" />

              {/* Santa Hat */}
              <path d="M 46 52 Q 66 16 98 34 Q 88 46 92 52 Z" fill="#ef4444" />
              <rect x="44" y="47" width="52" height="10" rx="5" fill="#ffffff" />
              <circle cx="101" cy="35" r="7" fill="#ffffff" />
            </svg>
          </div>

          <p className="santa-frameless-text">
            Ho Ho Ho, <strong>{submittedWish.author}</strong>! Your wish is now glowing on the{' '}
            <strong>{shuttle.name}</strong> Christmas Tree.
          </p>

          <button
            type="button"
            className="btn btn-gold"
            onClick={onClose}
          >
            <span>View on Tree 🎄</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>🎄 Hang a Wish — {shuttle.name}</h3>
          <button
            type="button"
            className="icon-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Who is this wish for?</label>
            <div className="chip-row">
              {RECIPIENTS.map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`choice-chip ${recipient === r ? 'selected' : ''}`}
                  onClick={() => setRecipient(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Your Wish Message *</label>
            <textarea
              className="form-textarea"
              rows={3}
              maxLength={400}
              placeholder="Write your Christmas wish for the Driver Uncle or shuttle friends..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <div className="chip-row" style={{ marginTop: 8 }}>
              {shuttle.quickWishes.map((qw, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="quick-chip"
                  onClick={() => setMessage(qw)}
                >
                  + {qw.slice(0, 48)}...
                </button>
              ))}
            </div>
          </div>

          <div className="form-group form-row-2">
            <div>
              <label className="form-label">Your Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g., Kavindu"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                maxLength={40}
              />
            </div>
            <div>
              <label className="form-label">Batch / Faculty (Optional)</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g., Y2S2 IT"
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                maxLength={24}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Choose Tree Ornament</label>
            <div className="chip-row">
              {ORNAMENTS.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={`choice-chip ${ornament === o.id ? 'selected' : ''}`}
                  onClick={() => setOrnament(o.id)}
                >
                  {o.emoji} {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Card Accent Color</label>
            <div className="chip-row">
              {CARD_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`choice-chip ${color === c.id ? 'selected' : ''}`}
                  onClick={() => setColor(c.id)}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: c.border,
                      marginRight: 6,
                    }}
                  />
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p style={{ color: '#b91c1c', fontSize: '0.88rem', fontWeight: 600, marginBottom: 12 }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={submitting}
          >
            <Send size={17} />
            <span>{submitting ? 'Hanging on Tree...' : 'Hang Wish on Tree'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
