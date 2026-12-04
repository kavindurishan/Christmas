import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { X } from 'lucide-react';
import { Snowfall } from './components/Snowfall';
import { HomePage } from './pages/HomePage';
import { ShuttlePage } from './pages/ShuttlePage';
import { DriverPresentPage } from './pages/DriverPresentPage';

export function App() {
  const [showKrmModal, setShowKrmModal] = useState(false);

  return (
    <BrowserRouter>
      <Snowfall />
      <main className="app-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shuttle/:shuttleId" element={<ShuttlePage />} />
          <Route path="/shuttle/:shuttleId/present" element={<DriverPresentPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <footer className="site-footer no-print">
          <div>
            Designed &amp; Developed with{' '}
            <span style={{ color: '#fb7185', fontWeight: 700 }} aria-hidden="true">
              ♡
            </span>{' '}
            by{' '}
            <button
              type="button"
              className="footer-brand-highlight"
              onClick={() => setShowKrmModal(true)}
            >
              KRM Technologies
            </button>
          </div>
          <div className="footer-subline">
            A Technology Division of KRM Group
          </div>
        </footer>

        {showKrmModal && (
          <div
            className="modal-backdrop"
            onClick={() => setShowKrmModal(false)}
          >
            <div
              className="modal-card"
              style={{ textAlign: 'center', maxWidth: 420 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header" style={{ justifyContent: 'flex-end', marginBottom: 6 }}>
                <button
                  type="button"
                  className="icon-close"
                  onClick={() => setShowKrmModal(false)}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>

              <img
                src="/krm-logo.jpg"
                alt="KRM Technologies"
                style={{
                  width: 190,
                  maxWidth: '80%',
                  height: 'auto',
                  margin: '0 auto 12px',
                  display: 'block',
                  borderRadius: 12,
                }}
              />

              <h3 style={{ margin: '0 0 6px', fontSize: '1.35rem', color: '#0f172a' }}>
                KRM Technologies
              </h3>
              <div
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: 999,
                  background: '#eff6ff',
                  color: '#1e3a8a',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                A Technology Division of KRM Group
              </div>

              <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.6, margin: '0 0 18px' }}>
                Crafting modern web applications, digital experiences, and
                community initiatives — built for <strong>SLIIT Shuttles Christmas 2026</strong>.
              </p>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => setShowKrmModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </main>
    </BrowserRouter>
  );
}
export default App;
