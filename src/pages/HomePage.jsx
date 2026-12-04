import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Sparkles, TreePine, X } from 'lucide-react';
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
  const [showShuttlePicker, setShowShuttlePicker] = useState(false);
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
      {/* Full-Screen Hero with 3D Snowman Character */}
      <section className="hero-stage">
        <div className="hero-stage-inner">
          <div className="hero-stage-content">
            <div className="eyebrow">SLIIT Shuttle Christmas 2026</div>
            <h1 className="festive-font">
              Wishes to our <span className="text-gold">Santa</span>
            </h1>
            <p>
              A winter tribute for the drivers who get us to SLIIT safely every
              single day. Select your shuttle, hang an ornament on our tree, and
              share your gratitude.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => setShowShuttlePicker(true)}
              >
                <TreePine size={17} />
                <span>Explore &amp; Select Shuttle</span>
                <ArrowRight size={16} />
              </button>
              <a href="#wish-tree" className="btn btn-ghost">
                <Sparkles size={16} />
                <span>Wish Tree ({stats.total.count})</span>
              </a>
            </div>
          </div>

          <div className="hero-character-wrap">
            <img
              src="/char-snowman.jpg"
              alt="Christmas Snowman"
              className="character-blend"
            />
          </div>
        </div>
      </section>

      <div className="section-container">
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

          <button
            type="button"
            className="btn btn-gold"
            onClick={() => setShowShuttlePicker(true)}
          >
            <span>Add Your Ornament</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <aside className="tree-frameless">
          <ChristmasTree
            wishes={allWishes}
            onSelectWish={(wish) => setSelectedWish(wish)}
          />
          <p className="tree-panel-hint">
            {allWishes.length === 0
              ? 'The tree starts empty — select your shuttle to hang the first ornament.'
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

        {/* 3D Waving Santa Showcase */}
        <div className="santa-showcase">
          <div>
            <div className="eyebrow">For Our Shuttle Drivers</div>
            <h3 className="section-title festive-font" style={{ fontSize: '2.2rem' }}>
              Make Their <span className="text-gold">Christmas</span> Unforgettable
            </h3>
            <p className="section-desc">
              Every wish you hang is saved for your shuttle&apos;s Driver Uncle
              and Helper so we can present all the messages together on the
              final ride before the holidays.
            </p>
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => setShowShuttlePicker(true)}
            >
              <span>Send Your Wish Now</span>
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="hero-character-wrap">
            <img
              src="/char-santa.jpg"
              alt="Santa Claus waving with gifts"
              className="character-blend"
            />
          </div>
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

      </div>

      {/* Shuttle Picker Modal (triggered from "Explore & Select Shuttle") */}
      {showShuttlePicker && (
        <div
          className="modal-backdrop"
          onClick={() => setShowShuttlePicker(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>🚌 Select Your SLIIT Shuttle</h3>
              <button
                type="button"
                className="icon-close"
                onClick={() => setShowShuttlePicker(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ color: 'var(--text-soft)', marginTop: 0, marginBottom: 16 }}>
              Choose your shuttle route to open its dedicated Wish Tree &amp; send your Christmas wish:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {shuttleList.map((shuttle) => (
                <Link
                  key={shuttle.id}
                  to={`/shuttle/${shuttle.id}`}
                  className="shuttle-card"
                  style={{ padding: 18 }}
                  onClick={() => setShowShuttlePicker(false)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1.15rem', color: '#ffffff' }}>
                        {shuttle.name}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--gold)', marginTop: 2 }}>
                        {shuttle.route} • {stats[shuttle.id]?.count || 0} Wishes
                      </div>
                    </div>
                    <span className="btn-circle">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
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
