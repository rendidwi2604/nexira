import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Orbit,
  X,
} from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/nexira';
import { FadeContent, SpotlightCard } from './reactbits';

function getWebpSet(pngPath) {
  const stem = pngPath.replace(/\.png$/i, '');
  return {
    srcSet: `${stem}-480.webp 480w, ${stem}-800.webp 800w`,
    fullWebp: `${stem}.webp`,
  };
}

export default function ProjectRing() {
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 'grid' : 'ring'
  );
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(
    () => (category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cat === category)),
    [category]
  );

  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const stateRef = useRef({
    angle: 0,
    targetAngle: null,
    velocity: 0,
    drag: false,
    lastX: 0,
    moved: 0,
    hover: false,
  });

  const count = filtered.length;
  const step = 360 / count;
  const radius = Math.max(260, Math.round(162 / Math.tan(Math.PI / count)) + 64);

  useEffect(() => {
    const s = stateRef.current;
    s.angle = 0;
    s.targetAngle = null;
    s.velocity = 0;
    setActiveIndex(0);
  }, [category]);

  useEffect(() => {
    if (viewMode !== 'ring') return;
    const stageEl = stageRef.current;
    if (!stageEl) return;

    let raf = null;
    let inView = false;
    const s = stateRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = () => {
      if (!inView || document.hidden) {
        raf = null;
        return;
      }

      if (s.drag) {
        s.targetAngle = null;
      } else if (s.targetAngle !== null) {
        const diff = s.targetAngle - s.angle;
        s.angle += diff * 0.12;
        if (Math.abs(diff) < 0.15) {
          s.angle = s.targetAngle;
          s.targetAngle = null;
        }
      } else if (Math.abs(s.velocity) > 0.02) {
        s.angle += s.velocity;
        s.velocity *= 0.93;
      } else if (!s.hover && !selected && !reduce) {
        s.angle -= 0.12;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-radius}px) rotateY(${s.angle}deg)`;
      }

      const norm = ((-s.angle % 360) + 360) % 360;
      const idx = Math.round(norm / step) % count;
      setActiveIndex((prev) => (prev === idx ? prev : idx));

      raf = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!raf && inView && !document.hidden) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    if (ringRef.current) {
      ringRef.current.style.transform = `translateZ(${-radius}px) rotateY(${s.angle}deg)`;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) startLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(stageEl);

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [count, radius, selected, step, viewMode]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const rotateByStep = (dir) => {
    const s = stateRef.current;
    const currentSnap = Math.round(s.angle / step) * step;
    s.velocity = 0;
    s.targetAngle = currentSnap + dir * step;
  };

  const rotateToIndex = (targetIdx) => {
    const s = stateRef.current;
    const target = -targetIdx * step;
    const delta = ((((target - s.angle) % 360) + 540) % 360) - 180;
    s.velocity = 0;
    s.targetAngle = s.angle + delta;
  };

  const s = stateRef.current;

  const renderPreview = (p, isGrid = false) => {
    const { srcSet } = getWebpSet(p.img);
    return (
      <div
        className={`pv pv-img-wrap${isGrid ? ' pv-grid-img' : ''}${p.wide ? ' pv-wide-mat' : ''}`}
        style={p.wide ? { background: p.matBg } : undefined}
      >
        <picture className="pv-pic">
          <source
            type="image/webp"
            srcSet={srcSet}
            sizes={isGrid ? '(max-width: 620px) 92vw, (max-width: 960px) 46vw, 350px' : '330px'}
          />
          <img
            src={p.img}
            alt={`Pratinjau proyek ${p.n}`}
            width={p.w}
            height={p.h}
            loading="lazy"
            decoding="async"
            draggable={false}
            className={`pv-img${p.wide ? ' pv-img-framed' : ''}`}
          />
        </picture>
      </div>
    );
  };

  const handleCardKey = (e, proj) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelected(proj);
    }
  };

  return (
    <>
      <div className="proj-header-row">
        <FadeContent>
          <h2 id="proyek-heading">Proyek pilihan</h2>
          <p className="lead">
            {viewMode === 'ring'
              ? 'Seret galeri untuk memutarnya, atau klik kartu untuk memperbesar gambar & detail.'
              : 'Klik kartu untuk memperbesar pratinjau dan melihat detail pengerjaan.'}
          </p>
        </FadeContent>

        <FadeContent delay={0.08} className="proj-toolbar">
          <div className="proj-cats" role="group" aria-label="Filter kategori proyek">
            {PROJECT_CATEGORIES.map((c) => (
              <button
                type="button"
                key={c.id}
                aria-pressed={category === c.id}
                className={`cat-pill${category === c.id ? ' on' : ''}`}
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="view-switch" role="group" aria-label="Pilih mode tampilan proyek">
            <button
              type="button"
              aria-pressed={viewMode === 'ring'}
              className={viewMode === 'ring' ? 'on' : ''}
              onClick={() => setViewMode('ring')}
            >
              <Orbit size={15} aria-hidden="true" />
              <span>3D</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              className={viewMode === 'grid' ? 'on' : ''}
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid size={15} aria-hidden="true" />
              <span>Grid</span>
            </button>
          </div>
        </FadeContent>
      </div>

      {viewMode === 'ring' ? (
        <FadeContent>
          <div
            className="stage"
            ref={stageRef}
            onPointerDown={(e) => {
              s.drag = true;
              s.lastX = e.clientX;
              s.moved = 0;
              s.velocity = 0;
            }}
            onPointerMove={(e) => {
              if (s.drag) {
                const dx = e.clientX - s.lastX;
                s.angle += dx * 0.28;
                s.velocity = dx * 0.2;
                s.moved += Math.abs(dx);
                s.lastX = e.clientX;
              }
            }}
            onPointerUp={() => {
              s.drag = false;
            }}
            onPointerLeave={() => {
              s.drag = false;
              s.hover = false;
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') s.hover = true;
            }}
          >
            <div className="ring3" ref={ringRef}>
              {filtered.map((p, i) => (
                <article
                  key={p.id}
                  className="pcard"
                  role="button"
                  tabIndex={0}
                  aria-label={`Lihat detail proyek ${p.n}`}
                  style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
                  onClick={() => {
                    if (s.moved < 8) setSelected(p);
                  }}
                  onKeyDown={(e) => handleCardKey(e, p)}
                >
                  {renderPreview(p, false)}
                  <div className="tx">
                    <div className="pcard-head">
                      <h3>{p.n}</h3>
                      <ArrowUpRight size={17} className="pcard-arrow" aria-hidden="true" />
                    </div>
                    <p>{p.d}</p>
                    <div className="pcard-tags">
                      {p.t.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="ring-controls">
            <button
              type="button"
              className="ring-nav-btn"
              aria-label="Proyek sebelumnya"
              onClick={() => rotateByStep(1)}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <div className="ring-dots" role="group" aria-label="Navigasi kartu proyek">
              {filtered.map((p, idx) => (
                <button
                  type="button"
                  key={p.id}
                  className={`ring-dot-hit${activeIndex === idx ? ' on' : ''}`}
                  aria-label={`Fokus ke proyek ${p.n}`}
                  aria-pressed={activeIndex === idx}
                  onClick={() => rotateToIndex(idx)}
                >
                  <span className="ring-dot-bar" aria-hidden="true" />
                </button>
              ))}
            </div>
            <button
              type="button"
              className="ring-nav-btn"
              aria-label="Proyek berikutnya"
              onClick={() => rotateByStep(-1)}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </FadeContent>
      ) : (
        <div className="proj-grid">
          {filtered.map((p, idx) => (
            <FadeContent key={p.id} delay={idx * 0.04}>
              <SpotlightCard
                className="proj-grid-card"
                tilt
                onClick={() => setSelected(p)}
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`Lihat detail proyek ${p.n}`}
                  className="proj-card-hit"
                  onKeyDown={(e) => handleCardKey(e, p)}
                >
                  {renderPreview(p, true)}
                  <div className="tx">
                    <div className="pcard-head">
                      <h3>{p.n}</h3>
                      <ArrowUpRight size={18} className="pcard-arrow" aria-hidden="true" />
                    </div>
                    <p>{p.d}</p>
                    <div className="pcard-tags">
                      {p.t.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      )}

      {selected && (
        <div
          className="modal-backdrop modal-fade-in"
          onClick={() => setSelected(null)}
        >
          <div
            className="modal-card modal-pop-in"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup detail proyek"
              onClick={() => setSelected(null)}
            >
              <X size={18} aria-hidden="true" />
            </button>
            <div className="modal-pv modal-img-wrap">
              <picture>
                <source srcSet={getWebpSet(selected.img).fullWebp} type="image/webp" />
                <img
                  src={selected.img}
                  alt={`Studi kasus ${selected.n}`}
                  width={selected.w}
                  height={selected.h}
                  decoding="async"
                  className="modal-img"
                />
              </picture>
            </div>
            <div className="modal-body">
              <div className="modal-meta">
                <span className="tag">{selected.role}</span>
                <span className="tag">{selected.year}</span>
              </div>
              <h3 id="modal-project-title">{selected.n}</h3>
              <p>{selected.summary}</p>
              <div className="modal-tags">
                {selected.t.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="#kontak"
                className="btn"
                onClick={() => setSelected(null)}
              >
                Buat proyek serupa
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
