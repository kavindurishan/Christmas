import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Sparkles, TreePine } from 'lucide-react';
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
    CARD_COLORS.find((c) => c.id === id)?.border || '#f5cb6c';

  return (
    <div>
      {/* Clean Editorial Navbar */}
      <nav className="navbar">
        <Link to="/" className="nav-brand">
          <span>🎄</span>
          <span>Wishes to our Santa</span>
        </Link>

        <div className="nav-links">
          <a href="#top" className="nav-link active">
            Home
          </a>
          <a href="#wish-tree" className="nav-link">
            Wish Tree
          </a>
          <Link to="/shuttle/panadura" className="nav-link">
            Panadura
          </Link>
          <Link to="/shuttle/negombo" className="nav-link">
            Negombo
          </Link>
        </div>

        <a href="#shuttles" className="btn btn-gold" style={{ padding: '9px 18px', fontSize: '0.84rem' }}>
          <span>🎄 Hang a Wish</span>
          <ArrowRight size={15} />
        </a>
      </nav>

      {/* Hero Section */}
      <section id="top" className="hero-editorial">
        <div>
          <div className="eyebrow">SLIIT Shuttle Christmas 2026</div>
          <h1 className="festive-font">
            Wishes to our <span className="text-gold">Santa</span>
          </h1>
          <p>
            A winter tribute for the drivers who get us to SLIIT safely every
            single day. Pick your shuttle, hang an ornament on our tree, and
            share your gratitude.
          </p>
          <div className="hero-cta-row">
            <a href="#shuttles" className="btn btn-gold">
              <TreePine size={17} />
              <span>Choose Your Shuttle</span>
              <ArrowRight size={16} />
            </a>
            <a href="#wish-tree" className="btn btn-ghost">
              <Sparkles size={16} />
              <span>View Wish Tree ({stats.total.count})</span>
            </a>
          </div>
        </div>
        <div aria-hidden="true" style={{ minHeight: 190 }} />
      </section>

      <div className="section-divider" />

      {/* Section 2: Community Wish Tree + Merged Stats */}
      <section id="wish-tree" className="tree-feature-section">
        <div>
          <div className="eyebrow">Community Wish Tree</div>
          <h2 className="section-title festive-font">
            A Season of Joy, Gratitude and{' '}
            <span className="text-gold">Wishes</span>
          </h2>
          <p className="section-desc">
            Every wish posted from the <strong>Panadura</strong> and{' '}
            <strong>Negombo</strong> shuttles merges onto this tree as a
            glowing ornament. Tap any ornament to read a student&apos;s message.
          </p>

          <div className="stats-grid-compact">
            <div className="stat-tile">
              <div className="stat-value">{stats.total.count}</div>
              <div className="stat-label">Total Wishes</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value">{stats.panadura.count}</div>
              <div className="stat-label">Panadura</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value">{stats.negombo.count}</div>
              <div className="stat-label">Negombo</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value">{stats.total.driverCount}</div>
              <div className="stat-label">For Driver</div>
            </div>
          </div>

          <a href="#shuttles" className="btn btn-ghost">
            <span>Add Your Ornament</span>
            <ArrowRight size={16} />
          </a>
        </div>

        <aside className="tree-frameless">
          <ChristmasTree
            wishes={allWishes}
            onSelectWish={(wish) => setSelectedWish(wish)}
          />
          <p className="tree-panel-hint">
            {allWishes.length === 0
              ? 'The tree starts empty — select your shuttle below to hang the first ornament.'
              : `${allWishes.length} ornaments hanging from Panadura & Negombo shuttles.`}
          </p>
        </aside>
      </section>

      <div className="section-divider" />

      {/* Section 3: Choose Your Shuttle */}
      <section id="shuttles" style={{ padding: '16px 0 12px' }}>
        <div className="section-header-row">
          <div>
            <div className="eyebrow">Choose Your Route</div>
            <h2 className="section-title festive-font" style={{ marginBottom: 0 }}>
              Select Your <span className="text-gold">SLIIT Shuttle</span>
            </h2>
          </div>
          <span className="wish-count-pill">
            ❤️ {stats.total.reactions} Total Reactions
          </span>
        </div>

        <div className="shuttle-grid">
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
                    <span className="shuttle-badge">
                      <MapPin size={13} />
                      <span>{shuttle.route}</span>
                    </span>
                    <span className="wish-count-pill">
                      {sStats.count} {sStats.count === 1 ? 'Wish' : 'Wishes'}
                    </span>
                  </div>
                  <h3>{shuttle.name}</h3>
                  <div className="shuttle-tagline">{shuttle.tagline}</div>
                  <p className="shuttle-desc">{shuttle.description}</p>
                </div>

                <div className="shuttle-card-footer">
                  <span>Open {shuttle.name} &amp; Hang Wish</span>
                  <span className="btn-circle">
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Section 4: Merged Wish Wall */}
      {allWishes.length > 0 && (
        <section style={{ marginTop: 48 }}>
          <div className="wall-header">
            <h2 className="festive-font" style={{ margin: 0, fontSize: '2rem', color: '#ffffff' }}>
              All Shuttle <span className="text-gold">Wishes</span> ({visibleWishes.length})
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

      {/* Footer Banner */}
      <footer className="footer-banner">
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#ffffff' }}>
            🎄 SLIIT Shuttles • Wishes to our Santa
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 2 }}>
            Panadura &amp; Negombo Shuttle Christmas Tribute 2026
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/shuttle/panadura" className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>
            Panadura Tree
          </Link>
          <Link to="/shuttle/negombo" className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>
            Negombo Tree
          </Link>
        </div>
      </footer>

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
