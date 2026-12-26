import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../data/nexira';

export default function Journey() {
  const boxRef = useRef(null);
  const fillRef = useRef(null);
  const orbRef = useRef(null);
  const pathLengthRef = useRef(0);
  const lastProgressRef = useRef(-1);

  const [sz, setSz] = useState({ w: 1000, h: 980 });
  const [reached, setReached] = useState(0);

  const { w, h } = sz;
  const isCompact = w < 700;
  const X = isCompact ? [26, 26] : [w * 0.25, w * 0.75];
  const ys = [0.125, 0.375, 0.625, 0.875].map((v) => v * h);
  const mid = (a, b) => (a + b) / 2;

  const pathD = isCompact
    ? `M${X[0]} 0 L${X[0]} ${h}`
    : `M${X[0]} 0 L${X[0]} ${ys[0]} C${X[0]} ${mid(ys[0], ys[1])} ${X[1]} ${mid(ys[0], ys[1])} ${X[1]} ${ys[1]} C${X[1]} ${mid(ys[1], ys[2])} ${X[0]} ${mid(ys[1], ys[2])} ${X[0]} ${ys[2]} C${X[0]} ${mid(ys[2], ys[3])} ${X[1]} ${mid(ys[2], ys[3])} ${X[1]} ${ys[3]} L${X[1]} ${h}`;

  useEffect(() => {
    const fill = fillRef.current;
    if (!fill) return;
    const total = fill.getTotalLength();
    pathLengthRef.current = total;
    fill.style.strokeDasharray = `${total}`;
    lastProgressRef.current = -1;
  }, [pathD]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const measure = () => {
      const r = box.getBoundingClientRect();
      setSz({ w: r.width || 1000, h: r.height || 980 });
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(box);

    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      const fill = fillRef.current;
      const orb = orbRef.current;
      if (!fill || !orb || !box) return;

      const r = box.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.6 - r.top) / r.height));
      if (Math.abs(p - lastProgressRef.current) < 0.0005) return;
      lastProgressRef.current = p;

      const total = pathLengthRef.current || fill.getTotalLength();
      const point = fill.getPointAtLength(total * p);
      fill.style.strokeDashoffset = `${total * (1 - p)}`;
      orb.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;

      const nextReached = [0.125, 0.375, 0.625, 0.875]
        .map((v) => v * r.height)
        .filter((y) => point.y >= y - 6).length;
      setReached((prev) => (prev === nextReached ? prev : nextReached));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className={`pr${isCompact ? ' pr-compact' : ''}`} ref={boxRef}>
      <svg width={w} height={h} style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
        <defs>
          <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0040e0" />
            <stop offset="1" stopColor="#00c6ff" />
          </linearGradient>
        </defs>
        <path
          d={pathD}
          fill="none"
          stroke="var(--line)"
          strokeWidth="3"
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
        <path
          ref={fillRef}
          d={pathD}
          fill="none"
          stroke="url(#pg)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <div className="orb" ref={orbRef} />
      {PROCESS_STEPS.map((s, i) => {
        const on = reached > i;
        return (
          <React.Fragment key={s.title}>
            <div
              className={`pnode${on ? ' on' : ''}`}
              style={{ left: X[i % 2], top: ys[i] }}
              aria-hidden="true"
            >
              {i + 1}
            </div>
            <div
              className={`pcd ${isCompact ? 'm' : i % 2 ? 'l' : 'r'}${on ? ' on' : ''}`}
              style={{ top: ys[i] }}
            >
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="tag">{s.dur}</span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}
