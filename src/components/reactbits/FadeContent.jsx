import React, { useEffect, useRef, useState } from 'react';

/**
 * ReactBits FadeContent — lightweight IntersectionObserver scroll reveal (0 KB external runtime).
 */
export default function FadeContent({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  y = 22,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`rb-fade${visible ? ' on' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--rb-y': `${y}px`,
        '--rb-dur': `${duration}s`,
        '--rb-delay': `${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
