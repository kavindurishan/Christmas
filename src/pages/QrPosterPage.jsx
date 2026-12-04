import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { ArrowLeft, Printer, QrCode } from 'lucide-react';
import { SHUTTLES } from '../data/shuttles';

export function QrPosterPage() {
  const [baseUrl, setBaseUrl] = useState(() => window.location.origin);
  const [qrImages, setQrImages] = useState({});

  const targets = [
    {
      key: 'panadura',
      tag: 'Panadura ⇄ SLIIT',
      title: 'Panadura Shuttle Wishes',
      subtitle:
        'Scan this QR code to hang your Christmas wish on the Panadura Shuttle Tree for our Driver Uncle & friends!',
      url: `${baseUrl.replace(/\/$/, '')}/shuttle/panadura`,
    },
    {
      key: 'negombo',
      tag: 'Negombo ⇄ SLIIT',
      title: 'Negombo Shuttle Wishes',
      subtitle:
        'Scan this QR code to hang your Christmas wish on the Negombo Shuttle Tree for our Driver Uncle & friends!',
      url: `${baseUrl.replace(/\/$/, '')}/shuttle/negombo`,
    },
    {
      key: 'home',
      tag: 'All SLIIT Shuttles',
      title: 'SLIIT Shuttle Christmas Wishes',
      subtitle:
        'Scan to pick your shuttle (Panadura or Negombo) and send your Christmas wishes!',
      url: `${baseUrl.replace(/\/$/, '')}/`,
    },
  ];

  useEffect(() => {
    let active = true;
    Promise.all(
      targets.map(async (t) => {
        const dataUrl = await QRCode.toDataURL(t.url, {
          width: 320,
          margin: 1,
          color: { dark: '#0b241c', light: '#ffffff' },
        });
        return [t.key, dataUrl];
      })
    ).then((entries) => {
      if (active) {
        setQrImages(Object.fromEntries(entries));
      }
    });
    return () => {
      active = false;
    };
  }, [baseUrl]);

  return (
    <div>
      <header className="topbar no-print">
        <Link to="/" className="btn btn-ghost">
          <ArrowLeft size={17} />
          <span>Back Home</span>
        </Link>
        <button
          type="button"
          className="btn btn-gold"
          onClick={() => window.print()}
        >
          <Printer size={17} />
          <span>Print QR Posters</span>
        </button>
      </header>

      <section className="hero no-print" style={{ marginBottom: 20 }}>
        <div className="hero-badge">
          <QrCode size={14} />
          <span>Ready for Bus Seats &amp; Windows</span>
        </div>
        <h1 className="festive-font">Printable Shuttle QR Posters</h1>
        <p>
          Students can scan these QR codes with their phone camera to go
          directly to their shuttle&apos;s Wish Tree.
        </p>

        <div
          className="tree-panel"
          style={{ maxWidth: 560, margin: '18px auto 0', textAlign: 'left' }}
        >
          <label className="form-label">
            App Public URL (Update this when you host online or use your Wi-Fi IP):
          </label>
          <input
            type="url"
            className="form-input"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://your-shuttle-wishes.onrender.com"
          />
        </div>
      </section>

      <div className="qr-grid">
        {targets.map((t) => (
          <div key={t.key} className="qr-poster">
            <span className="qr-poster-tag">{t.tag}</span>
            <h2 className="festive-font">{t.title}</h2>
            <p>{t.subtitle}</p>
            <div className="qr-img-box">
              {qrImages[t.key] ? (
                <img src={qrImages[t.key]} alt={`QR code for ${t.title}`} />
              ) : (
                <div style={{ width: 190, height: 190 }} />
              )}
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 4 }}>
              🎄 Merry Christmas &amp; Safe Travels! 🚌
            </div>
            <div className="qr-url-caption">{t.url}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
