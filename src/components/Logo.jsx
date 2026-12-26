import React from 'react';

// Source aspect ratio: 470 x 84 (~5.595 : 1)
const LOGO_RATIO = 470 / 84;

export default function Logo({
  theme = 'light',
  priority = false,
  className = '',
  height = 26,
}) {
  const isDark = theme === 'dark';
  const base = isDark ? '/logo-nexira-dark' : '/logo-nexira-light';
  const width = Math.round(height * LOGO_RATIO);

  return (
    <a
      href="#top"
      className={`logo ${className}`}
      aria-label="Nexira – kembali ke bagian atas halaman"
    >
      <picture>
        <source srcSet={`${base}.webp`} type="image/webp" />
        <img
          src={`${base}.png`}
          alt="Nexira"
          width={width}
          height={height}
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          style={{ height, width: 'auto', display: 'block' }}
        />
      </picture>
    </a>
  );
}
