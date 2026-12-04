import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CARD_COLORS, ORNAMENTS, RECIPIENTS } from '../data/shuttles';

export function WishModal({ shuttle, onClose, onCreated }) {
  const [recipient, setRecipient] = useState(RECIPIENTS[0]);
  const [author, setAuthor] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [batch, setBatch] = useState('');
  const [ornament, setOrnament] = useState('star');
  const [color, setColor] = useState('crimson');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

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
          isAnonymous,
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
      onClose();
    } catch {
      setError('Network error. Please try again.');
      setSubmitting(false);
    }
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

          <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label className="form-label">Your Name</label>
              <input
                type="text"
                className="form-input"
                placeholder={isAnonymous ? 'Anonymous' : 'e.g., Kavindu'}
                disabled={isAnonymous}
                value={isAnonymous ? '' : author}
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
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
              />
              <span>Post anonymously</span>
            </label>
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
            <p style={{ color: '#fca5a5', fontSize: '0.88rem', fontWeight: 600, marginBottom: 12 }}>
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
