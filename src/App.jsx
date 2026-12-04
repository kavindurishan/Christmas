import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Snowfall } from './components/Snowfall';
import { HomePage } from './pages/HomePage';
import { ShuttlePage } from './pages/ShuttlePage';
import { DriverPresentPage } from './pages/DriverPresentPage';
import { QrPosterPage } from './pages/QrPosterPage';

export function App() {
  return (
    <BrowserRouter>
      <Snowfall />
      <main className="app-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shuttle/:shuttleId" element={<ShuttlePage />} />
          <Route path="/shuttle/:shuttleId/present" element={<DriverPresentPage />} />
          <Route path="/qr" element={<QrPosterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
export default App;
