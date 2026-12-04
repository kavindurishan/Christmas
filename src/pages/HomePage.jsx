import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bus, Sparkles, TreePine, ArrowRight } from 'lucide-react';
import { CARD_COLORS, ORNAMENTS, SHUTTLES } from '../data/shuttles';
import { ChristmasTree } from '../components/ChristmasTree';
import { WishDetailModal } from '../components/WishDetailModal';

export function HomePage() {
  const [stats, setStats] = useState({
    panadura: { count: 0, driverCount: 0, reactions: 0 },
    negombo: { count: 0, driverCount: 0, reactions: 0 },
    total: { count: 0, driverCount: 0, reactions: 0 },
  });
  const [allWishes, setAllWishes] = useState([]);
  const [selectedWish, setSelectedWish] = useState(null);
  const [shuttleFilter, setShuttleFilter] = useState('all');

  useEffect(() => {
    let active = true;

    const loadAllWishes = () => {
      fetch('/api/wishes', { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!active || !data) return;
          setAllWishes(data.wishes || []);
          if (data.stats) {
            setStats(data.stats);
          }
        })
        .catch(() => {});
    };

    loadAllWishes();
    const interval = setInterval(loadAllWishes, 4000);
    window.addEventListener('focus', loadAllWishes);

    return () => {
      active = false;
      clearInterval(interval);
      window.removeEventListener('focus', loadAllWishes);
    };
  }, []);

  async function handleReact(wishId, type) {
    const target = allWishes.find((w) => w.id === wishId);
    if (!target?.shuttleId) return;
    try {
      const res = await fetch(`/api/wishes/${target.shuttleId}/${wishId}/react`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type }),
      });
      const data = await res.json();
      if (res.ok && data.wish) {
        const updated = {
          ...data.wish,
          shuttleId: target.shuttleId,
          shuttleName: target.shuttleName,
        };
        setAllWishes((prev) => prev.map((w) => (w.id === wishId ? updated : w)));
        if (data.stats) setStats(data.stats);
        if (selectedWish?.id === wishId) {
          setSelectedWish(updated);
        }
      }
    } catch {
      // ignore transient error
    }
  }

  const shuttleList = [SHUTTLES.panadura, SHUTTLES.negombo];
  const visibleWishes =
    shuttleFilter === 'all'
      ? allWishes
      : allWishes.filter((w) => w.shuttleId === shuttleFilter);

  const getEmoji = (id) => ORNAMENTS.find((o) => o.id === id)?.emoji || '🎄';
  const getBorderColor = (id) =>
    CARD_COLORS.find((c) => c.id === id)?.border || '#1d4ed8';

  return (
    <div>
      <header className="topbar">
        <div className="brand-pill">
          <Bus size={16} />
          <span>SLIIT Shuttles • Wishes to our Santa</span>
        </div>
        <div className="brand-pill">
          <span>🎄 {stats.total.count} Wishes Hanging</span>
        </div>
      </header>

      <section className="hero">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>SLIIT Shuttle Christmas 2026</span>
        </div>
        <h1 className="festive-font">Wishes to our Santa</h1>
        <p>
          Select your shuttle below to hang your Christmas wish ornament on the
          tree for our <strong>Driver Uncle, Helper &amp; Friends</strong>.
        </p>
      </section>

      {/* Merged Live Calculation Bar */}
      <section className="stats-bar" aria-label="Shuttle Wish Statistics">
        <div className="stat-card">
          <div className="stat-value">{stats.total.count}</div>
          <div className="stat-label">Total Wishes</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.panadura.count}</div>
          <div className="stat-label">Panadura Shuttle</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.negombo.count}</div>
          <div className="stat-label">Negombo Shuttle</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.total.driverCount}</div>
          <div className="stat-label">For Driver Uncle</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.total.reactions}</div>
          <div className="stat-label">Reactions</div>
        </div>
      </section>

      <div className="home-showcase">
        <aside className="tree-frameless">
          <ChristmasTree
            wishes={allWishes}
            onSelectWish={(wish) => setSelectedWish(wish)}
          />
          <p className="tree-panel-hint">
            {allWishes.length === 0
              ? 'The tree is ready and waiting — select your shuttle to hang the first ornament!'
              : `Click any of the ${allWishes.length} ornaments on the tree to read the wish.`}
          </p>
        </aside>

        <section className="shuttle-stack">
          {shuttleList.map((shuttle) => {
            const sStats = stats[shuttle.id] || { count: 0, driverCount: 0 };
            return (
              <Link
                key={shuttle.id}
                to={`/shuttle/${shuttle.id}`}
                className="shuttle-card"
              >
                <div>
                  <div className="shuttle-card-top">
                    <div className="shuttle-icon">🚌</div>
                    <span className="wish-count-pill">
                      {sStats.count} {sStats.count === 1 ? 'Wish' : 'Wishes'}
                    </span>
                  </div>
                  <h2>{shuttle.name}</h2>
                  <div className="shuttle-route">{shuttle.route}</div>
                  <div className="shuttle-tagline">{shuttle.tagline}</div>
                  <p className="shuttle-desc">{shuttle.description}</p>
                </div>

                <div className="btn btn-primary" style={{ width: '100%' }}>
                  <TreePine size={18} />
                  <span>Open {shuttle.name} &amp; Add Wish</span>
                  <ArrowRight size={17} />
                </div>
              </Link>
            );
          })}
        </section>
      </div>

      {/* Merged Wishes Feed across both shuttles */}
      {allWishes.length > 0 && (
        <section style={{ marginTop: 48 }}>
          <div className="wall-header">
            <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#ffffff' }}>
              All Shuttle Wishes ({visibleWishes.length})
            </h2>
            <div className="filter-pills">
              {[
                { id: 'all', label: `All (${allWishes.length})` },
                { id: 'panadura', label: `Panadura (${stats.panadura.count})` },
                { id: 'negombo', label: `Negombo (${stats.negombo.count})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`filter-pill ${shuttleFilter === tab.id ? 'active' : ''}`}
                  onClick={() => setShuttleFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="wishes-list">
            {visibleWishes.map((wish) => (
              <article
                key={wish.id}
                className="wish-card"
                style={{ borderTopColor: getBorderColor(wish.color) }}
              >
                <div>
                  <div className="wish-card-top">
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                      <span className="wish-shuttle-tag">{wish.shuttleName}</span>
                      <span className="wish-recipient">To: {wish.recipient}</span>
                    </div>
                    <span className="wish-ornament-badge">
                      {getEmoji(wish.ornament)}
                    </span>
                  </div>
                  <p className="wish-message">{wish.message}</p>
                </div>

                <div className="wish-footer">
                  <div>
                    <div className="wish-author">{wish.author}</div>
                    {wish.batch && <div className="wish-batch">{wish.batch}</div>}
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
        </section>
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
