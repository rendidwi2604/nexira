import React, { useEffect, useRef, useState } from 'react';

/**
 * ReactBits-inspired CountUp component with cubic ease-out animation.
 */
export default function CountUp({ to, suffix = '', duration = 1600, className = '' }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(to);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(to * eased));
            if (p < 1) window.requestAnimationFrame(tick);
          };
          window.requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  return (
    <b ref={ref} className={className}>
      {val}
      {suffix}
    </b>
  );
}
