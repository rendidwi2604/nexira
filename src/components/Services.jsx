import React, { useEffect, useState } from 'react';
import { SERVICES } from '../data/nexira';
import { FadeContent } from './reactbits';

const handleTilt = (e) => {
  if (!window.matchMedia('(hover: hover)').matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-3px)`;
};

const handleUntilt = (e) => {
  e.currentTarget.style.transform = '';
};

function getServiceWebpSet(imgPath) {
  const stem = imgPath.replace(/\.(png|jpe?g)$/i, '');
  return `${stem}-480.webp 480w, ${stem}-800.webp 920w`;
}

export default function Services() {
  const [active, setActive] = useState(0);
  // Track which service images have been viewed so switching tabs crossfades smoothly without reloading
  const [loadedTabs, setLoadedTabs] = useState({ 0: true });

  useEffect(() => {
    setLoadedTabs((prev) => (prev[active] ? prev : { ...prev, [active]: true }));
  }, [active]);

  // Warm next tab image quietly on hover/idle once user interacts with Services
  const warmTab = (idx) => {
    setLoadedTabs((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  };

  return (
    <FadeContent className="svc">
      <ul
        className="sl"
        onPointerEnter={() => {
          SERVICES.forEach((_, idx) => warmTab(idx));
        }}
      >
        {SERVICES.map((s, i) => {
          const isOpen = i === active;
          return (
            <li
              key={s.id}
              className={isOpen ? 'on' : ''}
              onMouseEnter={() => {
                warmTab(i);
                if (window.matchMedia('(hover: hover)').matches) setActive(i);
              }}
            >
              <button
                type="button"
                id={`svc-tab-${s.id}`}
                aria-expanded={isOpen}
                aria-controls={`svc-panel-${s.id}`}
                onClick={() => setActive(i)}
                onFocus={() => {
                  warmTab(i);
                  setActive(i);
                }}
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
        className="sp sp-photo-stage"
        onMouseMove={handleTilt}
        onMouseLeave={handleUntilt}
      >
        {SERVICES.map((s, i) => {
          if (!loadedTabs[i]) return null;
          const isCurrent = i === active;
          return (
            <picture
              key={s.id}
              className={`sp-pic${isCurrent ? ' on' : ''}`}
              aria-hidden={!isCurrent}
            >
              <source
                type="image/webp"
                srcSet={getServiceWebpSet(s.img)}
                sizes="(max-width: 860px) 90vw, 460px"
              />
              <img
                src={s.img}
                alt={`Ilustrasi layanan ${s.t} Nexira`}
                width={s.w}
                height={s.h}
                loading="lazy"
                decoding="async"
                className="sp-img"
              />
            </picture>
          );
        })}
      </div>
    </FadeContent>
  );
}
