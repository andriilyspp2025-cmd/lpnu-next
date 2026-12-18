import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import ImageTracer from 'imagetracerjs';
import { optimize } from 'svgo';

const DIR = path.resolve('public/images/institutes');
const SOURCES = [
  ['ikni', 'ikni.jpg'], ['ikta', 'ikta.jpg'], ['ikte', 'ikte.png'],
  ['imfn', 'imfn.jpg'], ['iard', 'iard.jpg'], ['ibib', 'ibib.jpg'],
  ['igdg', 'igdg.jpg'], ['iesk', 'iesk.jpg'], ['imit', 'imit.jpg'],
  ['ikhkht', 'ikhkht.png'], ['ipmt', 'ipmt.png'], ['inem', 'inem.jpg'],
  ['ivbi', 'ivbi.jpg'], ['igsn', 'igsn.jpg'], ['ippo', 'ippo.jpg']
];

const TRACE_OPT = {
  ltres: 0.35,
  qtres: 0.35,
  pathomit: 3,
  rightangleenhance: true,
  colorsampling: 2,
  numberofcolors: 14,
  mincolorratio: 0.002,
  colorquantcycles: 5,
  layering: 0,
  strokewidth: 0,
  linefilter: false,
  scale: 1,
  roundcoords: 1,
  viewbox: true,
  desc: false,
  blurradius: 0
};

function parseHex(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function relLum(r, g, b) {
  const f = (v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function saturation(r, g, b) {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  return max === 0 ? 0 : (max - min) / max;
}

function cleanWhitePaths(svg) {
  return svg.replace(/<path\b[^>]*\bfill="(#[0-9a-fA-F]{3,6})"[^>]*\/?>/g, (tag, hex) => {
    const [r, g, b] = parseHex(hex);
    return r >= 230 && g >= 230 && b >= 230 ? '' : tag;
  });
}

function remapForDarkHero(svg) {
  const mapColor = (hex) => {
    const [r, g, b] = parseHex(hex);
    const L = relLum(r, g, b);
    const S = saturation(r, g, b);
    if (L < 0.16) return '#F6F4EF';
    if (S >= 0.55 && L >= 0.16) return hex;
    if (L < 0.42 && S < 0.4) return '#D8DDE8';
    if (L < 0.35 && b > r && b > g) return '#E8EDF7';
    return hex;
  };
  return svg
    .replace(/\bfill="(#[0-9a-fA-F]{3,6})"/g, (_, hex) => `fill="${mapColor(hex)}"`)
    .replace(/\bstroke="(#[0-9a-fA-F]{3,6})"/g, (_, hex) => `stroke="${mapColor(hex)}"`);
}

function optimizeSvg(svg) {
  return optimize(svg, {
    multipass: true,
    plugins: ['preset-default', 'removeDimensions']
  }).data;
}

for (const [slug, file] of SOURCES) {
  const inputPath = path.join(DIR, file);
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .resize({ width: 760, height: 760, fit: 'inside', withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = new Uint8ClampedArray(data);
  for (let i = 0; i < rgba.length; i += 4) {
    const r = rgba[i], g = rgba[i + 1], b = rgba[i + 2], a = rgba[i + 3];
    if (a < 80 || (r >= 224 && g >= 224 && b >= 224)) {
      rgba[i + 3] = 0;
    } else {
      rgba[i + 3] = 255;
    }
  }

  const rawSvg = ImageTracer.imagedataToSVG(
    { width: info.width, height: info.height, data: rgba },
    TRACE_OPT
  );

  const normalized = optimizeSvg(rawSvg);
  const baseSvg = optimizeSvg(cleanWhitePaths(normalized));
  const heroSvg = optimizeSvg(remapForDarkHero(baseSvg));

  await fs.writeFile(path.join(DIR, `${slug}.svg`), baseSvg, 'utf8');
  await fs.writeFile(path.join(DIR, `${slug}-hero.svg`), heroSvg, 'utf8');

  const s1 = (await fs.stat(path.join(DIR, `${slug}.svg`))).size;
  const s2 = (await fs.stat(path.join(DIR, `${slug}-hero.svg`))).size;
  console.log(`${slug}: ${info.width}x${info.height} -> ${slug}.svg (${s1}B), ${slug}-hero.svg (${s2}B)`);
}
console.log('VECTORIZE_ALL_OK=1');
