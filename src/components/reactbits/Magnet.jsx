import React, { useRef, useState } from 'react';

/**
 * ReactBits-inspired Magnet wrapper for tactile button attraction.
 */
export default function Magnet({ children, strength = 0.25, padding = 16, className = '' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const maxW = r.width / 2 + padding;
    const maxH = r.height / 2 + padding;
    if (Math.abs(dx) < maxW && Math.abs(dy) < maxH) {
      setPos({ x: dx * strength, y: dy * strength });
    }
  };

  const handleLeave = () => setPos({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      className={`magnet-wrap ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        display: 'inline-flex',
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: pos.x === 0 && pos.y === 0 ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'transform 0.12s ease-out',
      }}
    >
      {children}
    </div>
  );
}
