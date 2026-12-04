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

              <div style={{ padding: '20px 24px 20px', position: 'relative' }}>
                <button
                  type="button"
                  className="icon-close"
                  style={{
                    borderRadius: '50%',
                    position: 'absolute',
                    top: 16,
                    right: 16,
                  }}
                  onClick={() => setShowKrmModal(false)}
                  aria-label="Close"
                >
                  <X size={16} />
                </button>

                {/* Centered Prominent Logo (No Frame) + Name */}
                <div style={{ textAlign: 'center', marginBottom: 20 }}>
                  <img
                    src="/krm-logo.jpg"
                    alt="KRM Technologies"
                    style={{
                      width: 185,
                      maxWidth: '72%',
                      height: 'auto',
                      margin: '2px auto 10px',
                      display: 'block',
                    }}
                  />

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      flexWrap: 'wrap',
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: '1.28rem', fontWeight: 800, color: '#0f172a' }}>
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
                  <div style={{ fontSize: '0.84rem', color: '#2563eb', fontWeight: 600, marginTop: 4 }}>
                    A Technology Division of KRM Group
                  </div>
                </div>

                {/* Compact Single Row: Email + WhatsApp Icon */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'stretch',
                    gap: 10,
                    marginBottom: 18,
                  }}
                >
                  <a
                    href="mailto:krmgroup.sl@gmail.com"
                    style={{
                      flex: 1,
                      minWidth: 0,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 13,
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                    }}
                  >
                    <span
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 9,
                        background: '#e0f2fe',
                        color: '#0284c7',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Mail size={16} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.64rem',
                          fontWeight: 800,
                          letterSpacing: '0.06em',
                          color: '#64748b',
                        }}
                      >
                        EMAIL
                      </div>
                      <div
                        style={{
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        krmgroup.sl@gmail.com
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/94778277802"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message on WhatsApp"
                    title="Message on WhatsApp"
                    style={{
                      width: 52,
                      borderRadius: 13,
                      background: '#059669',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: '0 6px 16px rgba(5, 150, 105, 0.28)',
                    }}
                  >
                    <MessageCircle size={22} />
                  </a>
                </div>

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
