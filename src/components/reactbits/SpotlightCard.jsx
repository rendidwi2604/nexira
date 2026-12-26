import React, { useRef, useState } from 'react';

/**
 * ReactBits-inspired SpotlightCard with cursor-following glow and optional 3D tilt.
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'var(--glow)',
  tilt = true,
  onClick,
  style,
}) {
  const ref = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y, opacity: 1 });

    if (tilt && window.matchMedia('(hover: hover)').matches) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateY(-2px)`;
    }
  };

  const handleLeave = () => {
    setCoords((prev) => ({ ...prev, opacity: 0 }));
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <div
      ref={ref}
      className={`spotlight-card ${className}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      <div
        className="spotlight-glow"
        style={{
          opacity: coords.opacity,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
