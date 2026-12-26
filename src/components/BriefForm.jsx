import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BRIEF_OPTIONS } from '../data/nexira';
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

export default function BriefForm() {
  const [sel, setSel] = useState({ jenis: 0, dana: 1, waktu: 1 });
  const [name, setName] = useState('');
  const [copied, setCopied] = useState(false);

  const msg = `Halo Nexira, saya ${name.trim() || '[nama Anda]'}. Saya butuh ${BRIEF_OPTIONS.jenis[sel.jenis].toLowerCase()} dengan anggaran ${BRIEF_OPTIONS.dana[sel.dana].toLowerCase()} dan target ${BRIEF_OPTIONS.waktu[sel.waktu].toLowerCase()}.`;

  const mailHref = `mailto:hello@nexira.id?subject=${encodeURIComponent(
    'Proyek ' + BRIEF_OPTIONS.jenis[sel.jenis]
  )}&body=${encodeURIComponent(msg)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(msg);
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
            aria-pressed={sel[key] === idx}
            onClick={() => setSel((prev) => ({ ...prev, [key]: idx }))}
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
          Pilih yang paling sesuai. Kami balas dalam 1 hari kerja dengan estimasi waktu dan biaya.
        </p>
        <p className="lead" style={{ marginTop: 24 }}>
          Atau tulis langsung ke{' '}
          <a href="mailto:hello@nexira.id" className="contact-mail">
            hello@nexira.id
          </a>
        </p>
      </FadeContent>

      <FadeContent delay={0.08}>
        <div className="bf" onMouseMove={handleTilt} onMouseLeave={handleUntilt}>
          {renderGroup('jenis', 'Anda butuh apa?')}
          {renderGroup('dana', 'Anggaran')}
          {renderGroup('waktu', 'Target selesai')}

          <h3>Nama Anda</h3>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Rina dari Kopi Lumora"
            aria-label="Nama Anda"
          />

          <p className="msg" key={msg}>
            {msg}
          </p>

          <div className="bf-actions">
            <Magnet strength={0.16}>
              <a className="btn" href={mailHref}>
                Kirim brief ini
              </a>
            </Magnet>
            <button
              type="button"
              className="btn-ghost"
              onClick={handleCopy}
              aria-label="Salin teks brief"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? 'Tersalin' : 'Salin teks'}</span>
            </button>
          </div>
        </div>
      </FadeContent>
    </>
  );
}
