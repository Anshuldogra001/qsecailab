// Generates the emblem, full logo, favicons, app icons and social image
// from the original logo file in source-assets/. Run with: npm run images
//
// The original is 2048x2048 with a transparent background. The shield emblem
// sits above a transparent gap at about y = 1511-1530, so we crop at y = 1520
// and then trim to the visible pixels. The logo is never redrawn or recoloured.

import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'source-assets/Gemini_Generated_Image.png';
const NAVY = { r: 1, g: 21, b: 58, alpha: 1 }; // #01153A
const ASSETS = 'src/assets/brand';
const PUBLIC = 'public';

await mkdir(ASSETS, { recursive: true });

/** Bounding box of pixels whose alpha is above `t`, within the top `maxY` rows. */
async function alphaBox(file, maxY, t = 1, maxX = Infinity) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, channels } = info;
  const xEnd = Math.min(width, maxX);
  let x0 = width, y0 = maxY, x1 = -1, y1 = -1;
  for (let y = 0; y < maxY; y++) {
    for (let x = 0; x < xEnd; x++) {
      if (data[(y * width + x) * channels + 3] > t) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  return { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
}

const meta = await sharp(SRC).metadata();
const emblemBox = await alphaBox(SRC, 1520);
// The bottom-right corner (x > 1860) holds a small image-generator watermark,
// not part of the logo, so it is left out of the full-logo crop.
const fullBox = await alphaBox(SRC, meta.height, 1, 1860);
console.log('emblem box', emblemBox, 'full box', fullBox);

// Emblem master (transparent), 1000 px wide. Astro turns this into AVIF/WebP
// at the sizes each page uses.
const emblem = sharp(SRC).extract(emblemBox);
await emblem.clone().resize({ width: 1000 }).png({ compressionLevel: 9 }).toFile(path.join(ASSETS, 'emblem.png'));

// Full logo (emblem + wordmark), only for large sizes on navy.
await sharp(SRC).extract(fullBox).resize({ width: 1000 }).png({ compressionLevel: 9 }).toFile(path.join(ASSETS, 'logo-full.png'));

// Square emblem on a transparent canvas, used for favicons.
async function squareEmblem(size, { background = { r: 0, g: 0, b: 0, alpha: 0 }, pad = 0 } = {}) {
  const inner = Math.round(size * (1 - pad * 2));
  const buf = await sharp(SRC).extract(emblemBox)
    .resize({ width: inner, height: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: buf, gravity: 'center' }])
    .png({ compressionLevel: 9 });
}

await (await squareEmblem(32)).toFile(path.join(PUBLIC, 'favicon-32.png'));
await (await squareEmblem(16)).toFile(path.join(PUBLIC, 'favicon-16.png'));
// Apple and Android icons need an opaque background.
await (await squareEmblem(180, { background: NAVY, pad: 0.12 })).toFile(path.join(PUBLIC, 'apple-touch-icon.png'));
await (await squareEmblem(192, { background: NAVY, pad: 0.12 })).toFile(path.join(PUBLIC, 'icon-192.png'));
await (await squareEmblem(512, { background: NAVY, pad: 0.12 })).toFile(path.join(PUBLIC, 'icon-512.png'));

// favicon.ico containing 16, 32 and 48 px PNGs.
const icoSizes = [16, 32, 48];
const pngs = await Promise.all(icoSizes.map(async (s) => (await squareEmblem(s)).toBuffer()));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
const dir = Buffer.alloc(16 * pngs.length);
let offset = 6 + dir.length;
pngs.forEach((png, i) => {
  const s = icoSizes[i];
  const o = i * 16;
  dir.writeUInt8(s, o); dir.writeUInt8(s, o + 1); dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
  dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
  dir.writeUInt32LE(png.length, o + 8); dir.writeUInt32LE(offset, o + 12);
  offset += png.length;
});
await writeFile(path.join(PUBLIC, 'favicon.ico'), Buffer.concat([header, dir, ...pngs]));

// Social image, 1200x630: the full logo on navy (the wordmark reads well there).
const ogLogo = await sharp(SRC).extract(fullBox).resize({ height: 520 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: NAVY } })
  .composite([{ input: ogLogo, gravity: 'center' }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(PUBLIC, 'og-image.png'));

// Research map figure: resized copies of the infographic (shown once, on /research/).
await sharp('source-assets/Quantum-Safe_Cybersecurity_Lab_Infographic_1.png')
  .png({ compressionLevel: 9 })
  .toFile(path.join(ASSETS, 'research-map.png'));

console.log('Images written to', ASSETS, 'and', PUBLIC);
