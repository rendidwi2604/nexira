import React from 'react';
import { motion } from 'framer-motion';

/**
 * ReactBits-inspired FadeContent wrapper for smooth scroll reveals.
 */
export default function FadeContent({
  children,
  className = '',
  delay = 0,
  duration = 0.7,
  y = 26,
  blur = false,
}) {
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y,
        filter: blur ? 'blur(6px)' : 'blur(0px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
      }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
