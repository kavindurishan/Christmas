import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bell,
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  Plus,
  Presentation,
  Snowflake,
  Sparkles,
  Star,
  TreePine,
} from 'lucide-react';
import { CARD_COLORS, SHUTTLES } from '../data/shuttles';
import { ChristmasTree } from '../components/ChristmasTree';
import { WishModal } from '../components/WishModal';
import { WishDetailModal } from '../components/WishDetailModal';

export function ShuttlePage() {
  const { shuttleId } = useParams();
  const navigate = useNavigate();
  const shuttle = SHUTTLES[shuttleId] || SHUTTLES.panadura;

  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(0);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedWish, setSelectedWish] = useState(null);

  const CARDS_PER_PAGE = 4;

  useEffect(() => {
    if (!SHUTTLES[shuttleId]) {
      navigate('/shuttle/panadura', { replace: true });
      return;
    }
    setCurrentPage(0);
    setLoading(true);
    fetch(`/api/wishes/${shuttleId}`)
      .then((res) => res.json())
      .then((data) => {
        setWishes(data.wishes || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [shuttleId, navigate]);

  async function handleReact(wishId, type) {
    try {
      const res = await fetch(`/api/wishes/${shuttle.id}/${wishId}/react`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type }),
      });
      const data = await res.json();
      if (res.ok && data.wish) {
        setWishes((prev) =>
          prev.map((w) => (w.id === wishId ? data.wish : w))
        );
        if (selectedWish?.id === wishId) {
          setSelectedWish(data.wish);
        }
      }
    } catch {
      // ignore transient error
    }
  }

  const filteredWishes =
    filter === 'All'
      ? wishes
      : wishes.filter((w) =>
          filter === 'Driver'
            ? w.recipient.toLowerCase().includes('driver')
            : !w.recipient.toLowerCase().includes('driver')
        );

  const totalPages = Math.max(1, Math.ceil(filteredWishes.length / CARDS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages - 1);
  const visibleWishes = filteredWishes.slice(
    safePage * CARDS_PER_PAGE,
    (safePage + 1) * CARDS_PER_PAGE
  );

  const renderOrnamentIcon = (id) => {
    const props = { size: 15, strokeWidth: 1.8 };
    switch (id) {
      case 'star':
        return <Star {...props} />;
      case 'bell':
        return <Bell {...props} />;
      case 'gift':
        return <Gift {...props} />;
      case 'snowflake':
        return <Snowflake {...props} />;
      case 'santa':
        return <Sparkles {...props} />;
      default:
        return <TreePine {...props} />;
    }
  };
  const getCardTheme = (id) =>
    CARD_COLORS.find((c) => c.id === id) || CARD_COLORS[1];

  return (
    <div>
      <header className="topbar">
        <Link to="/" className="btn btn-ghost">
          <ArrowLeft size={17} />
          <span>All Shuttles</span>
        </Link>

        <div className="nav-actions">
          <Link to={`/shuttle/${shuttle.id}/present`} className="btn btn-ghost">
            <Presentation size={17} />
            <span>Driver Mode</span>
          </Link>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowAddModal(true)}
          >
            <Plus size={18} />
            <span>Hang Your Wish</span>
          </button>
        </div>
      </header>

      <section className="hero" style={{ marginBottom: 24 }}>
        <div className="hero-badge" style={{ color: shuttle.accent }}>
          <Sparkles size={14} />
          <span>{shuttle.route}</span>
        </div>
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
        <p>
          <strong>{shuttle.name}</strong> — {shuttle.description}
        </p>
      </section>

      <div className="shuttle-workspace">
        <aside className="tree-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontWeight: 700, color: 'var(--gold)' }}>
              🎄 {wishes.length} Wishes on the Tree
            </span>
            <button
              type="button"
              className="btn btn-gold"
              style={{ padding: '6px 12px', fontSize: '0.82rem' }}
              onClick={() => setShowAddModal(true)}
            >
              + Add Wish
            </button>
          </div>

          <ChristmasTree
            wishes={wishes}
            onSelectWish={(wish) => setSelectedWish(wish)}
          />

          <p className="tree-panel-hint">
            Tap any ornament on the tree to read the student&apos;s wish!
          </p>
        </aside>

        <section>
          <div className="wall-header">
            <h2 style={{ margin: 0, fontSize: '1.35rem' }}>
              Wish Wall ({filteredWishes.length})
            </h2>
            <div className="filter-pills">
              {['All', 'Driver', 'Shuttle Friends'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`filter-pill ${filter === tab ? 'active' : ''}`}
                  onClick={() => {
                    setFilter(tab);
                    setCurrentPage(0);
                  }}
                >
                  {tab === 'Driver' ? 'For Driver Uncle' : tab}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <p style={{ color: 'var(--text-muted)' }}>Loading wishes...</p>
          ) : filteredWishes.length === 0 ? (
            <div className="tree-panel" style={{ padding: 32 }}>
              <p style={{ margin: '0 0 14px', color: 'var(--text-muted)' }}>
                No wishes in this category yet. Be the first to hang one!
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowAddModal(true)}
              >
                <Plus size={17} />
                <span>Hang First Wish</span>
              </button>
            </div>
          ) : (
            <>
              <div className={`wishes-list ${totalPages > 1 ? 'has-pagination' : ''}`}>
                {visibleWishes.map((wish) => {
                  const theme = getCardTheme(wish.color);
                  return (
                    <article
                      key={wish.id}
                      className="wish-card"
                      style={{
                        '--card-accent': theme.hex,
                        '--card-border': theme.border,
                      }}
                      onClick={() => setSelectedWish(wish)}
                    >
                      <div className="wish-card-body">
                        <div className="wish-card-top">
                          <span className="wish-recipient">{wish.recipient}</span>
                          <span className="wish-ornament-badge" aria-hidden="true">
                            {renderOrnamentIcon(wish.ornament)}
                          </span>
                        </div>
                        <p className="wish-message">“{wish.message}”</p>
                      </div>

                      <div className="wish-footer">
                        <div>
                          <div className="wish-author">{wish.author}</div>
                          {wish.batch && (
                            <div className="wish-batch">{wish.batch}</div>
                          )}
                        </div>
                        <div className="react-group">
                          <button
                            type="button"
                            className="react-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleReact(wish.id, 'heart');
                            }}
                          >
                            <Heart size={13} strokeWidth={2} className="react-icon-heart" />
                            <span>{wish.reactions?.heart || 0}</span>
                          </button>
                          <button
                            type="button"
                            className="react-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleReact(wish.id, 'tree');
                            }}
                          >
                            <TreePine size={13} strokeWidth={2} className="react-icon-tree" />
                            <span>{wish.reactions?.tree || 0}</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className="wish-pagination">
                  <button
                    type="button"
                    className="page-arrow-btn"
                    onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                    disabled={safePage === 0}
                    aria-label="Previous wishes"
                  >
                    <ChevronLeft size={18} />
                    <span>Prev</span>
                  </button>

                  <div className="page-dots" aria-label={`Page ${safePage + 1} of ${totalPages}`}>
                    {Array.from({ length: totalPages }).map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`page-dot ${idx === safePage ? 'active' : ''}`}
                        onClick={() => setCurrentPage(idx)}
                        aria-label={`Go to page ${idx + 1}`}
                      />
                    ))}
                    <span className="page-counter">
                      {safePage + 1} / {totalPages}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="page-arrow-btn"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
                    disabled={safePage === totalPages - 1}
                    aria-label="Next wishes"
                  >
                    <span>Next</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {showAddModal && (
        <WishModal
          shuttle={shuttle}
          onClose={() => setShowAddModal(false)}
          onCreated={(newWish) => {
            setWishes((prev) => [newWish, ...prev]);
            setCurrentPage(0);
          }}
        />
      )}

      {selectedWish && (
        <WishDetailModal
          wish={selectedWish}
          onClose={() => setSelectedWish(null)}
          onReact={handleReact}
        />
      )}
    </div>
  );
}
