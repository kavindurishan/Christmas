import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, Presentation, Sparkles } from 'lucide-react';
import { CARD_COLORS, ORNAMENTS, SHUTTLES } from '../data/shuttles';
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
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedWish, setSelectedWish] = useState(null);

  useEffect(() => {
    if (!SHUTTLES[shuttleId]) {
      navigate('/shuttle/panadura', { replace: true });
      return;
    }
    let active = true;
    setLoading(true);

    const loadShuttleWishes = () => {
      fetch(`/api/wishes/${shuttleId}`, { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!active || !data) return;
          setWishes(data.wishes || []);
          setLoading(false);
        })
        .catch(() => {
          if (active) setLoading(false);
        });
    };

    loadShuttleWishes();
    const interval = setInterval(loadShuttleWishes, 4000);
    window.addEventListener('focus', loadShuttleWishes);

    return () => {
      active = false;
      clearInterval(interval);
      window.removeEventListener('focus', loadShuttleWishes);
    };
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

  const getEmoji = (id) => ORNAMENTS.find((o) => o.id === id)?.emoji || '🎄';
  const getBorderColor = (id) =>
    CARD_COLORS.find((c) => c.id === id)?.border || '#f5c451';

  return (
    <div>
      <header className="topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-ghost">
            <ArrowLeft size={17} />
            <span>All Shuttles</span>
          </Link>

          <div className="shuttle-switcher">
            <button
              type="button"
              className={`switch-tab ${shuttle.id === 'panadura' ? 'active' : ''}`}
              onClick={() => navigate('/shuttle/panadura')}
            >
              Panadura
            </button>
            <button
              type="button"
              className={`switch-tab ${shuttle.id === 'negombo' ? 'active' : ''}`}
              onClick={() => navigate('/shuttle/negombo')}
            >
              Negombo
            </button>
          </div>
        </div>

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
        <h1 className="festive-font">Wishes to our Santa 🎅</h1>
        <p>
          <strong>{shuttle.name}</strong> — {shuttle.description}
        </p>
      </section>

      <div className="shuttle-workspace">
        <aside className="tree-frameless">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, padding: '0 8px' }}>
            <span style={{ fontWeight: 800, color: '#ffffff' }}>
              🎄 {wishes.length} {wishes.length === 1 ? 'Ornament' : 'Ornaments'} on Tree
            </span>
            <button
              type="button"
              className="btn btn-white"
              style={{ padding: '6px 14px', fontSize: '0.82rem' }}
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
            {wishes.length === 0
              ? 'This tree is empty — tap "+ Add Wish" to hang the first ornament!'
              : 'Click any ornament on the tree to read the student\'s wish!'}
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
                  onClick={() => setFilter(tab)}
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
            <div className="wishes-list">
              {filteredWishes.map((wish) => (
                <article
                  key={wish.id}
                  className="wish-card"
                  style={{ borderTopColor: getBorderColor(wish.color) }}
                >
                  <div>
                    <div className="wish-card-top">
                      <span className="wish-recipient">To: {wish.recipient}</span>
                      <span className="wish-ornament-badge">
                        {getEmoji(wish.ornament)}
                      </span>
                    </div>
                    <p className="wish-message">{wish.message}</p>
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
                        onClick={() => handleReact(wish.id, 'heart')}
                      >
                        ❤️ {wish.reactions?.heart || 0}
                      </button>
                      <button
                        type="button"
                        className="react-btn"
                        onClick={() => handleReact(wish.id, 'tree')}
                      >
                        🎄 {wish.reactions?.tree || 0}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {showAddModal && (
        <WishModal
          shuttle={shuttle}
          onClose={() => setShowAddModal(false)}
          onCreated={(newWish) => setWishes((prev) => [newWish, ...prev])}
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
