import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { WHATSAPP_CONTACTS } from '../data/nexira';

export function WhatsAppIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.35.07.12.07.72-.17 1.4z" />
    </svg>
  );
}

export default function FloatingWhatsApp({ message }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (open && wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const encoded = encodeURIComponent(message);

  return (
    <div className="wa-float" ref={wrapRef}>
      {open && (
        <div className="wa-menu drawer-in" role="dialog" aria-label="Pilih nomor WhatsApp Nexira">
          <div className="wa-menu-head">
            <span>Chat langsung via WhatsApp</span>
            <button
              type="button"
              className="wa-menu-close"
              aria-label="Tutup pilihan WhatsApp"
              onClick={() => setOpen(false)}
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="wa-menu-list">
            {WHATSAPP_CONTACTS.map((c) => (
              <a
                key={c.id}
                href={`https://wa.me/${c.phone}?text=${encoded}`}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-item"
                onClick={() => setOpen(false)}
              >
                <span className="wa-item-ic">
                  <WhatsAppIcon size={18} />
                </span>
                <span className="wa-item-txt">
                  <strong>{c.label}</strong>
                  <small>{c.display}</small>
                </span>
                <ArrowUpRight size={16} className="wa-item-arr" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        className={`wa-fab${open ? ' on' : ''}`}
        aria-label={open ? 'Tutup kontak WhatsApp' : 'Hubungi Nexira via WhatsApp'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <WhatsAppIcon size={25} />}
        <span className="wa-fab-txt">WhatsApp</span>
      </button>
    </div>
  );
}
