import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * ReactBits RotatingText component — spring-animated staggered character rotation.
 */
export default function RotatingText({
  texts = [],
  rotationInterval = 2800,
  staggerDuration = 0.025,
  className = '',
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (texts.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, rotationInterval);
    return () => window.clearInterval(id);
  }, [texts.length, rotationInterval]);

  const current = texts[index] || '';
  const words = current.split(' ');

  let charIndex = 0;

  return (
    <span className={`rb-rotating-text ${className}`} aria-live="polite">
      <span className="sr-only">{current}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current}
          className="rb-rotating-inner"
          aria-hidden="true"
          layout
          transition={{ layout: { type: 'spring', damping: 28, stiffness: 320 } }}
        >
          {words.map((word, wIdx) => (
            <span key={wIdx} className="rb-rotating-word">
              {[...word].map((ch, cIdx) => {
                const delay = charIndex * staggerDuration;
                charIndex += 1;
                return (
                  <motion.span
                    key={cIdx}
                    className="rb-rotating-char"
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-110%', opacity: 0 }}
                    transition={{
                      type: 'spring',
                      damping: 26,
                      stiffness: 340,
                      delay,
                    }}
                  >
                    {ch}
                  </motion.span>
                );
              })}
              {wIdx < words.length - 1 && <span className="rb-rotating-space">&nbsp;</span>}
            </span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
