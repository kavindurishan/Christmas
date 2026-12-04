import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bus, Sparkles, TreePine, ArrowRight } from 'lucide-react';
import { SHUTTLES } from '../data/shuttles';
import { ChristmasTree } from '../components/ChristmasTree';
import { WishDetailModal } from '../components/WishDetailModal';

export function HomePage() {
  const [counts, setCounts] = useState({ panadura: 0, negombo: 0 });
  const [allWishes, setAllWishes] = useState([]);
  const [selectedWish, setSelectedWish] = useState(null);

  useEffect(() => {
    fetch('/api/shuttles')
      .then((res) => res.json())
      .then((data) => {
        setCounts({
          panadura: data?.panadura?.count ?? 0,
          negombo: data?.negombo?.count ?? 0,
        });
      })
      .catch(() => {});

    fetch('/api/wishes')
      .then((res) => res.json())
      .then((data) => {
        setAllWishes(data?.wishes || []);
      })
      .catch(() => {});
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
        if (selectedWish?.id === wishId) {
          setSelectedWish(updated);
        }
      }
    } catch {
      // ignore transient error
    }
  }

  const shuttleList = [SHUTTLES.panadura, SHUTTLES.negombo];

  return (
    <div>
      <header className="topbar">
        <div className="brand-pill">
          <Bus size={16} />
          <span>SLIIT Shuttles • Wishes to our Santa</span>
        </div>
        <div className="wish-count-pill">
          🎅 {allWishes.length} Total Wishes
        </div>
      </header>

      <section className="hero">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>SLIIT Shuttle Christmas 2026</span>
        </div>
        <h1 className="festive-font">Wishes to our Santa 🎅</h1>
        <p>
          Explore wishes from all shuttles on the Christmas Tree below, or
          select your shuttle to hang your own wish for our{' '}
          <strong>Driver Uncle, Helper &amp; Friends</strong>!
        </p>
      </section>

      <div className="home-showcase">
        <aside className="tree-panel">
          <div style={{ fontWeight: 800, color: 'var(--red-dark)', marginBottom: 6 }}>
            🎄 All-Shuttle Christmas Tree ({allWishes.length})
          </div>
          <ChristmasTree
            wishes={allWishes}
            showShuttleTags={true}
            onSelectWish={(wish) => setSelectedWish(wish)}
          />
          <p className="tree-panel-hint">
            Tap any ornament or shuttle tag on the tree to read the wish!
          </p>
        </aside>

        <section className="shuttle-stack">
          {shuttleList.map((shuttle) => (
            <Link
              key={shuttle.id}
              to={`/shuttle/${shuttle.id}`}
              className="shuttle-card"
            >
              <div>
                <div className="shuttle-card-top">
                  <div className="shuttle-icon">🚌</div>
                  <span className="wish-count-pill">
                    🎄 {counts[shuttle.id]} Wishes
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
          ))}
        </section>
      </div>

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
