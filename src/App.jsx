import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Mail, MessageCircle, X } from 'lucide-react';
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
              style={{
                maxWidth: 460,
                padding: 0,
                overflow: 'hidden',
                borderRadius: 24,
                border: '1px solid #e2e8f0',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top gradient bar */}
              <div
                style={{
                  height: 4,
                  background: 'linear-gradient(90deg, #1d4ed8, #38bdf8, #10b981)',
                }}
              />

              <div style={{ padding: '22px 24px 20px' }}>
                {/* Header: Logo + Name + Available + Close */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    marginBottom: 20,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                    <div
                      style={{
                        border: '1.5px solid #38bdf8',
                        borderRadius: 14,
                        padding: '6px 10px',
                        background: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <img
                        src="/krm-logo.jpg"
                        alt="KRM Technologies"
                        style={{ width: 68, height: 'auto', display: 'block' }}
                      />
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <h3 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 800, color: '#0f172a' }}>
                          KRM Technologies
                        </h3>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            padding: '2px 9px',
                            borderRadius: 999,
                            background: '#ecfdf5',
                            border: '1px solid #a7f3d0',
                            color: '#047857',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                          }}
                        >
                          <span
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: '50%',
                              background: '#10b981',
                            }}
                          />
                          Available
                        </span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#2563eb', fontWeight: 600, marginTop: 3 }}>
                        A Technology Division of KRM Group
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="icon-close"
                    style={{ borderRadius: '50%', flexShrink: 0 }}
                    onClick={() => setShowKrmModal(false)}
                    aria-label="Close"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/94778277802"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{
                    width: '100%',
                    background: '#059669',
                    color: '#ffffff',
                    borderRadius: 14,
                    padding: '13px 16px',
                    fontSize: '0.94rem',
                    marginBottom: 12,
                    boxShadow: '0 8px 20px rgba(5, 150, 105, 0.25)',
                  }}
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp (+94 77 827 7802)</span>
                </a>

                {/* Email Box */}
                <a
                  href="mailto:krmgroup.sl@gmail.com"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '12px 14px',
                    borderRadius: 14,
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    marginBottom: 18,
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: '#e0f2fe',
                      color: '#0284c7',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={17} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        color: '#64748b',
                      }}
                    >
                      EMAIL
                    </div>
                    <div
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: '#0f172a',
                        wordBreak: 'break-all',
                      }}
                    >
                      krmgroup.sl@gmail.com
                    </div>
                  </div>
                </a>

                {/* Modal Footer */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: 14,
                    borderTop: '1px solid #f1f5f9',
                    fontSize: '0.78rem',
                    color: '#64748b',
                  }}
                >
                  <span>Engineered in Sri Lanka • KRM Group</span>
                  <button
                    type="button"
                    onClick={() => setShowKrmModal(false)}
                    style={{
                      padding: '7px 14px',
                      borderRadius: 10,
                      border: '1px solid #e2e8f0',
                      background: '#f8fafc',
                      color: '#0f172a',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </BrowserRouter>
  );
}
export default App;
