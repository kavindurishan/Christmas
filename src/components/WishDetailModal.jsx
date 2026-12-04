import React from 'react';
import { X } from 'lucide-react';
import { CARD_COLORS, ORNAMENTS } from '../data/shuttles';

export function WishDetailModal({ wish, onClose, onReact }) {
  if (!wish) return null;

  const emoji = ORNAMENTS.find((o) => o.id === wish.ornament)?.emoji || '🎄';
  const borderColor =
    CARD_COLORS.find((c) => c.id === wish.color)?.border || '#f5c451';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        style={{ borderTop: `5px solid ${borderColor}` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '1.6rem' }}>{emoji}</span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {wish.shuttleName && (
                <span className="wish-tag-shuttle" style={{ padding: '4px 10px', fontSize: '0.74rem' }}>
                  {wish.shuttleName} Shuttle
                </span>
              )}
              <div className="wish-recipient">To: {wish.recipient}</div>
            </div>
          </div>
          <button
            type="button"
            className="icon-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: '1.12rem', lineHeight: 1.6, margin: '8px 0 18px', whiteSpace: 'pre-wrap' }}>
          “{wish.message}”
        </p>

        <div className="wish-footer">
          <div>
            <div className="wish-author">— {wish.author}</div>
            {wish.batch && <div className="wish-batch">{wish.batch}</div>}
          </div>
          <div className="react-group">
            <button
              type="button"
              className="react-btn"
              onClick={() => onReact(wish.id, 'heart')}
            >
              ❤️ {wish.reactions?.heart || 0}
            </button>
            <button
              type="button"
              className="react-btn"
              onClick={() => onReact(wish.id, 'tree')}
            >
              🎄 {wish.reactions?.tree || 0}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
