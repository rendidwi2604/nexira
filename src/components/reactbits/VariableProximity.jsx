import React, { useEffect, useRef } from 'react';

/**
 * ReactBits VariableProximity headline — viewport-paused & delta-thresholded
 * so off-screen scrolling uses zero CPU/DOM mutations.
 */
export default function VariableProximity({
  lines = [],
  className = '',
  radius = 150,
  ariaLabel,
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;

    const chars = Array.from(el.querySelectorAll('.vp-ch'));
    const prevK = new Float32Array(chars.length).fill(-1);
    let centers = [];
    let mx = null;
    let my = 0;
    let lastMove = 0;
    let raf = null;
    let inView = true;

    const measure = () => {
      centers = chars.map((c) => {
        const r = c.getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
      });
    };

    const loop = (t) => {
      if (!inView || document.hidden) {
        raf = null;
        return;
      }

      let x = mx;
      let y = my;
      if (x === null || t - lastMove > 2600) {
        const b = el.getBoundingClientRect();
        x = b.left + ((t / 5) % (b.width + 320)) - 160;
        y = b.top + b.height / 2;
      }

      for (let i = 0; i < chars.length; i++) {
        const c = centers[i];
        if (!c) continue;
        const d = Math.hypot(c[0] - x, (c[1] - y) * 0.82);
        const k = Math.max(0, 1 - d / radius);
        if (Math.abs(k - prevK[i]) > 0.004) {
          prevK[i] = k;
          chars[i].style.setProperty('--k', k === 0 ? '0' : k.toFixed(3));
        }
      }
      raf = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (!raf && inView && !document.hidden) {
        measure();
        raf = window.requestAnimationFrame(loop);
      }
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      lastMove = performance.now();
    };

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) startLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(el);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('scroll', measure, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    const tm = window.setTimeout(measure, 1100);
    measure();
    startLoop();

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.clearTimeout(tm);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [radius, lines]);

  return (
    <h1 ref={ref} className={className} aria-label={ariaLabel || lines.join(' ')}>
      {lines.map((line, i) => (
        <span className="ln" key={i} aria-hidden="true">
          <span>
            {line.split(' ').map((word, j) => (
              <React.Fragment key={j}>
                <span className="wd">
                  {[...word].map((ch, k) => (
                    <span className="ch vp-ch" key={k}>
                      {ch}
                    </span>
                  ))}
                </span>{' '}
              </React.Fragment>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}
