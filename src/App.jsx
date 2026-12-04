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
          <span className="footer-logo-badge" aria-hidden="true">
            KR
          </span>
          <span>
            Crafted with ❤️ by <strong>Kavindu Rishan</strong> • SLIIT Shuttles 2026
          </span>
        </footer>
      </main>
    </BrowserRouter>
  );
}
export default App;
