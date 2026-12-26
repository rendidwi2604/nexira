import React, { useEffect, useRef } from 'react';

/**
 * ReactBits ClickSpark component — draws crisp radial electric sparks on pointer click.
 */
export default function ClickSpark({
  children,
  sparkColor = '#3c95ff',
  sparkSize = 9,
  sparkRadius = 22,
  sparkCount = 8,
  duration = 420,
}) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let raf;
    const draw = (now) => {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        sparksRef.current = sparksRef.current.filter((spark) => {
          const elapsed = now - spark.startTime;
          if (elapsed >= duration) return false;
          const progress = elapsed / duration;
          const eased = progress * (2 - progress);
          const dist = eased * sparkRadius;
          const lineLen = sparkSize * (1 - eased);

          const x1 = spark.x + dist * Math.cos(spark.angle);
          const y1 = spark.y + dist * Math.sin(spark.angle);
          const x2 = spark.x + (dist + lineLen) * Math.cos(spark.angle);
          const y2 = spark.y + (dist + lineLen) * Math.sin(spark.angle);

          ctx.strokeStyle = sparkColor;
          ctx.globalAlpha = 1 - progress;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          return true;
        });
      }
      if (sparksRef.current.length > 0) {
        raf = window.requestAnimationFrame(draw);
      } else {
        raf = null;
      }
    };

    const handleClick = (e) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const now = performance.now();
      for (let i = 0; i < sparkCount; i++) {
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: (2 * Math.PI * i) / sparkCount,
          startTime: now,
        });
      }
      if (!raf) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener('pointerdown', handleClick, { passive: true });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handleClick);
    };
  }, [sparkColor, sparkSize, sparkRadius, sparkCount, duration]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      />
      {children}
    </>
  );
}
