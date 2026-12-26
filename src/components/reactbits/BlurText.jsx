import React from 'react';

/**
 * ReactBits BlurText — zero-JS-overhead GPU CSS reveal that keeps initial opacity > 0
 * so Chromium records Largest Contentful Paint (LCP) on the very first frame.
 */
export default function BlurText({
  text,
  className = '',
  delay = 0.02,
  as: Tag = 'p',
}) {
  const words = text.split(' ');

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="rb-word"
          style={{ animationDelay: `${(i * delay).toFixed(3)}s` }}
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
