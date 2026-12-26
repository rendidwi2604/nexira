import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import {
  BRIEF_OPTIONS,
  CONTACT_EMAIL,
  WHATSAPP_CONTACTS,
} from '../data/nexira';
import { WhatsAppIcon } from './FloatingWhatsApp';
import { FadeContent, Magnet } from './reactbits';

const handleTilt = (e) => {
  if (!window.matchMedia('(hover: hover)').matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(950px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
};

const handleUntilt = (e) => {
  e.currentTarget.style.transform = '';
};

export default function BriefForm({ brief, setBrief, message }) {
  const [copied, setCopied] = useState(false);

  const subject = encodeURIComponent(`Proyek ${BRIEF_OPTIONS.jenis[brief.jenis]} – Nexira`);
  const encodedMsg = encodeURIComponent(message);
  const mailHref = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodedMsg}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure gracefully
    }
  };

  const renderGroup = (key, title) => (
    <>
      <h3>{title}</h3>
      <div className="chips" role="group" aria-label={title}>
        {BRIEF_OPTIONS[key].map((opt, idx) => (
          <button
            type="button"
            key={opt}
            className="chip"
            aria-pressed={brief[key] === idx}
            onClick={() => setBrief((prev) => ({ ...prev, [key]: idx }))}
          >
            {opt}
          </button>
        ))}
      </div>
    </>
  );

  return (
    <>
      <FadeContent>
        <h2 id="kontak-heading">Ceritakan proyek Anda dalam tiga pilihan.</h2>
        <p className="lead">
          Pilih yang paling sesuai. Pesan brief di samping otomatis terisi saat Anda klik tombol
          WhatsApp maupun Email.
        </p>

        <div className="ct-direct-list">
          {WHATSAPP_CONTACTS.map((c) => (
            <a
              key={c.id}
              href={`https://wa.me/${c.phone}?text=${encodedMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ct-direct-item"
            >
              <WhatsAppIcon size={17} />
              <span>
                {c.label}: <strong>{c.display}</strong>
              </span>
            </a>
          ))}
          <a href={mailHref} className="ct-direct-item">
            <Mail size={17} aria-hidden="true" />
            <span>
              Email: <strong>{CONTACT_EMAIL}</strong>
            </span>
          </a>
        </div>
      </FadeContent>

      <FadeContent delay={0.08}>
        <div className="bf" onMouseMove={handleTilt} onMouseLeave={handleUntilt}>
          {renderGroup('jenis', 'Anda butuh apa?')}
          {renderGroup('dana', 'Anggaran')}
          {renderGroup('waktu', 'Target selesai')}

          <div className="bf-grid-inputs">
            <div>
              <h3>Nama Anda</h3>
              <input
                value={brief.name}
                onChange={(e) => setBrief((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Contoh: Rina dari Kopi Lumora"
                aria-label="Nama Anda"
              />
            </div>
            <div>
              <h3>Pesan tambahan (opsional)</h3>
              <input
                value={brief.note}
                onChange={(e) => setBrief((prev) => ({ ...prev, note: e.target.value }))}
                placeholder="Contoh: Butuh halaman katalog & booking"
                aria-label="Pesan tambahan opsional"
              />
            </div>
          </div>

          <p className="msg" key={message}>
            {message}
          </p>

          <div className="bf-actions">
            {WHATSAPP_CONTACTS.map((c, idx) => (
              <Magnet key={c.id} strength={0.14}>
                <a
                  className={idx === 0 ? 'btn btn-wa' : 'btn-ghost btn-wa-alt'}
                  href={`https://wa.me/${c.phone}?text=${encodedMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={16} />
                  <span>{c.display}</span>
                </a>
              </Magnet>
            ))}

            <a className="btn-ghost" href={mailHref}>
              <Mail size={15} aria-hidden="true" />
              <span>Kirim Email</span>
            </a>

            <button
              type="button"
              className="btn-ghost"
              onClick={handleCopy}
              aria-label="Salin teks brief"
            >
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              <span>{copied ? 'Tersalin' : 'Salin'}</span>
            </button>
          </div>
        </div>
      </FadeContent>
    </>
  );
}
