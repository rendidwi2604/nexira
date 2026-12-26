import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const portoDir = path.resolve('public/porto');

const files = (await fs.readdir(portoDir)).filter((f) => f.toLowerCase().endsWith('.png'));

let totalOrig = 0;
let totalThumb = 0;

for (const file of files) {
  const fullPath = path.join(portoDir, file);
  const stat = await fs.stat(fullPath);
  totalOrig += stat.size;

  const stem = path.parse(file).name;
  const meta = await sharp(fullPath).metadata();

  // 1. 480w responsive WebP (1x mobile / 3D ring side cards)
  const out480 = path.join(portoDir, `${stem}-480.webp`);
  await sharp(fullPath)
    .resize({ width: 480, withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(out480);

  // 2. 800w responsive WebP (2x Retina card thumbnail)
  const out800 = path.join(portoDir, `${stem}-800.webp`);
  await sharp(fullPath)
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 84, effort: 6 })
    .toFile(out800);

  // 3. High-res modal WebP (max 1440w for crisp case-study reading)
  const outFull = path.join(portoDir, `${stem}.webp`);
  await sharp(fullPath)
    .resize({ width: 1440, withoutEnlargement: true })
    .webp({ quality: 86, effort: 6 })
    .toFile(outFull);

  const s480 = (await fs.stat(out480)).size;
  const s800 = (await fs.stat(out800)).size;
  const sFull = (await fs.stat(outFull)).size;
  totalThumb += s800;

  console.log(
    `${file.padEnd(21)} (${meta.width}x${meta.height}) ${(stat.size / 1024).toFixed(0)}KB -> 480w:${(s480 / 1024).toFixed(1)}KB | 800w:${(s800 / 1024).toFixed(1)}KB | full:${(sFull / 1024).toFixed(1)}KB`
  );
}

console.log(
  `\nTotal PNG weight: ${(totalOrig / 1024 / 1024).toFixed(2)} MB -> Total 800w WebP weight: ${(totalThumb / 1024).toFixed(0)} KB`
);
