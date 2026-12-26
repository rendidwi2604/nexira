import React from 'react';

/**
 * ReactBits-inspired ShinyText component for subtle metallic gradient shimmer.
 */
export default function ShinyText({ text, className = '', speed = 5 }) {
  return (
    <span
      className={`shiny-text ${className}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {text}
    </span>
  );
}
