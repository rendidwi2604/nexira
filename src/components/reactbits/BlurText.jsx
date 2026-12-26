import React from 'react';
import { motion } from 'framer-motion';

/**
 * ReactBits-inspired BlurText component for smooth blur-to-crisp text reveals.
 */
export default function BlurText({
  text,
  className = '',
  delay = 0.04,
  duration = 0.65,
  as = 'p',
}) {
  const words = text.split(' ');
  const Tag = motion[as] || motion.p;

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: delay,
          },
        },
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
          variants={{
            hidden: { opacity: 0, filter: 'blur(8px)', y: 12 },
            visible: {
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              transition: { duration, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
