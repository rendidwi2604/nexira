import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICES } from '../data/nexira';
import { FadeContent } from './reactbits';

const handleTilt = (e) => {
  if (!window.matchMedia('(hover: hover)').matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(950px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-3px)`;
};

const handleUntilt = (e) => {
  e.currentTarget.style.transform = '';
};

function ServiceMockup({ id }) {
  if (id === 'web') {
    return (
      <div className="sv-mock">
        <div className="sv-window" style={{ transform: 'translateZ(28px)' }}>
          <div className="sv-win-bar">
            <span className="sv-dots">
              <b />
              <b />
              <b />
            </span>
            <span className="sv-url">nexira.id</span>
          </div>
          <div className="sv-win-body">
            <div className="sv-line w80 lg" />
            <div className="sv-line w60" />
            <div className="sv-btn-row">
              <span className="sv-cta-pill">Lihat Katalog</span>
              <span className="sv-ghost-pill" />
            </div>
            <div className="sv-mini-grid">
              <div className="sv-mini-box" />
              <div className="sv-mini-box" />
              <div className="sv-mini-box" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'app') {
    return (
      <div className="sv-mock">
        <div className="sv-window" style={{ transform: 'translateZ(28px)' }}>
          <div className="sv-win-bar">
            <span className="sv-dots">
              <b />
              <b />
              <b />
            </span>
            <span className="sv-url">Panel Operasional</span>
          </div>
          <div className="sv-win-body">
            <div className="sv-kpi-row">
              <div className="sv-kpi">
                <small>Penjualan Bulan Ini</small>
                <strong>Rp 184,2 Jt</strong>
              </div>
              <div className="sv-kpi">
                <small>Pesanan</small>
                <strong>1.420</strong>
              </div>
            </div>
            <div className="sv-bars">
              {[42, 64, 52, 84, 72, 94, 86].map((h, idx) => (
                <span key={idx} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'uiux') {
    return (
      <div className="sv-mock">
        <div className="sv-window" style={{ transform: 'translateZ(28px)' }}>
          <div className="sv-win-bar">
            <span className="sv-dots">
              <b />
              <b />
              <b />
            </span>
            <span className="sv-url">Prototipe Antarmuka</span>
          </div>
          <div className="sv-win-body">
            <div className="sv-swatches">
              <span style={{ background: '#001848' }} />
              <span style={{ background: '#0040e0' }} />
              <span style={{ background: '#0072ff' }} />
              <span style={{ background: '#00c6ff' }} />
            </div>
            <div className="sv-proto-card">
              <div className="sv-avatar-row">
                <i />
                <div>
                  <div className="sv-line w70" />
                  <div className="sv-line w45 sm" />
                </div>
              </div>
              <div className="sv-toggle-row">
                <span>Komponen &amp; Grid 8pt</span>
                <b className="sv-switch" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'brand') {
    return (
      <div className="sv-mock">
        <div className="sv-window sv-brand-board" style={{ transform: 'translateZ(28px)' }}>
          <div className="sv-brand-grid">
            <div className="sv-mark-preview">
              <picture>
                <source srcSet="/logo-nexira-mark.webp" type="image/webp" />
                <img
                  src="/logo-nexira-mark.png"
                  alt=""
                  width="58"
                  height="58"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
            <div className="sv-typo-card">
              <big>Aa</big>
              <span>Sora &amp; Inter</span>
            </div>
          </div>
          <div className="sv-brand-rules">
            <span>Logo</span>
            <span>Palet Warna</span>
            <span>Panduan Merek</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sv-mock">
      <div className="sv-window" style={{ transform: 'translateZ(28px)' }}>
        <div className="sv-win-bar">
          <span className="sv-dots">
            <b />
            <b />
            <b />
          </span>
          <span className="sv-url">Pemantauan Server</span>
        </div>
        <div className="sv-win-body">
          <div className="sv-vitals">
            <div className="sv-vital-bars">
              <div>
                <small>Waktu respons server (38 md)</small>
                <i style={{ width: '92%' }} />
              </div>
              <div>
                <small>Pembaruan keamanan &amp; SSL</small>
                <i style={{ width: '100%' }} />
              </div>
              <div>
                <small>Cadangan data harian</small>
                <i style={{ width: '96%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];

  return (
    <FadeContent className="svc">
      <ul className="sl">
        {SERVICES.map((s, i) => {
          const isOpen = i === active;
          return (
            <li
              key={s.id}
              className={isOpen ? 'on' : ''}
              onMouseEnter={() => {
                if (window.matchMedia('(hover: hover)').matches) setActive(i);
              }}
            >
              <button
                type="button"
                id={`svc-tab-${s.id}`}
                aria-expanded={isOpen}
                aria-controls={`svc-panel-${s.id}`}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span>{s.t}</span>
                <i aria-hidden="true" />
              </button>
              <div
                className="sd"
                id={`svc-panel-${s.id}`}
                role="region"
                aria-labelledby={`svc-tab-${s.id}`}
              >
                <div>
                  <p>{s.d}</p>
                  <div className="sd-tags">
                    {s.g.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div
        className="sp"
        onMouseMove={handleTilt}
        onMouseLeave={handleUntilt}
        aria-hidden="true"
      >
        {SERVICES.map((s, i) => (
          <div
            key={s.id}
            className="bg"
            style={{ background: s.c, opacity: i === active ? 1 : 0 }}
          />
        ))}
        <div className="sp-grid-overlay" />
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="sp-content"
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <ServiceMockup id={current.id} />
          </motion.div>
        </AnimatePresence>
      </div>
    </FadeContent>
  );
}
