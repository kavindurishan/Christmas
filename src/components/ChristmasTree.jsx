import React from 'react';
import { CARD_COLORS, ORNAMENTS } from '../data/shuttles';

/**
 * Compute deterministic (left%, top%) positions inside the realistic tree's
 * triangular pine canopy so ALL posted wishes fit cleanly on the tree.
 */
function getTreePosition(index, total) {
  const count = Math.max(total, 1);
  // Distribute vertically from 18% (near top) to 73% (above gifts)
  const t = count === 1 ? 0.35 : index / (count - 1);
  const top = 18 + t * 55;

  // Canopy half-width grows linearly from 7% at top to 28% at bottom
  const maxHalfWidth = 7 + t * 21;
  // Golden-angle-like horizontal spread across rows so pins don't overlap
  const angle = index * 2.39996;
  const horizontalRatio = Math.sin(angle);
  const left = 50 + horizontalRatio * maxHalfWidth;

  return {
    left: `${left.toFixed(1)}%`,
    top: `${top.toFixed(1)}%`,
  };
}

export function ChristmasTree({ wishes, onSelectWish, showShuttleTags = false }) {
  const getEmoji = (ornamentId) =>
    ORNAMENTS.find((o) => o.id === ornamentId)?.emoji || '🎄';

  const getColor = (colorId) =>
    CARD_COLORS.find((c) => c.id === colorId)?.border || '#c81e2b';

  return (
    <div>
      <div className="tree-stage">
        <img
          src="/christmas-tree.jpg"
          alt="SLIIT Shuttle Christmas Tree"
          className="tree-img"
        />

        {/* All posted wishes displayed directly on the tree */}
        {wishes.map((wish, idx) => {
          const pos = getTreePosition(idx, wishes.length);
          const ringColor = getColor(wish.color);
          return (
            <button
              key={wish.id}
              type="button"
              className="tree-wish-pin"
              style={{
                left: pos.left,
                top: pos.top,
                borderColor: ringColor,
              }}
              onClick={() => onSelectWish(wish)}
              title={`${wish.shuttleName ? `[${wish.shuttleName}] ` : ''}Wish from ${wish.author}`}
            >
              <span>{getEmoji(wish.ornament)}</span>
              {showShuttleTags && wish.shuttleName ? (
                <span className="tree-pin-shuttle">{wish.shuttleName}</span>
              ) : (
                <span>{wish.author.split(' ')[0]}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Clickable Wish Tag Pills for all wishes */}
      {wishes.length > 0 && (
        <div className="tree-tags-cloud">
          {wishes.map((wish) => (
            <button
              key={wish.id}
              type="button"
              className="wish-tag-pill"
              onClick={() => onSelectWish(wish)}
            >
              <span>{getEmoji(wish.ornament)}</span>
              {showShuttleTags && wish.shuttleName && (
                <span className="wish-tag-shuttle">{wish.shuttleName}</span>
              )}
              <span>{wish.author}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
