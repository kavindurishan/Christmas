import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Snowfall } from './components/Snowfall';
import { HomePage } from './pages/HomePage';
import { ShuttlePage } from './pages/ShuttlePage';
import { DriverPresentPage } from './pages/DriverPresentPage';

export function App() {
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
            by <span className="footer-brand-highlight">KRM Technologies</span>
          </div>
          <div className="footer-subline">
            A Technology Division of KRM Group
          </div>
        </footer>
      </main>
    </BrowserRouter>
  );
}
export default App;
