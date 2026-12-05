// The share card (/og.png, 1200x630), drawn once at build time.
//
// Text is turned into vector outlines from the font files in src/assets/og/,
// then sharp turns the SVG into a PNG. Nothing here uses fonts installed on
// the build machine or the network, so the card looks the same everywhere.
import type { APIRoute } from 'astro';
import { create, type Font } from 'fontkit';
import sharp from 'sharp';
import { site } from '../data/site';
import loraMediumData from '../assets/og/lora-latin-500-normal.woff?inline';
import interRegularData from '../assets/og/inter-latin-400-normal.woff?inline';
import interMediumData from '../assets/og/inter-latin-500-normal.woff?inline';

export const prerender = true;

const WIDTH = 1200;
const HEIGHT = 630;
const MARGIN = 96;
const MAX_TEXT = WIDTH - MARGIN * 2;

// Light theme tokens from src/styles/global.css.
const PAPER = '#faf7f2';
const INK = '#2b2a27';
const MUTED = '#57534c';
const RUST = '#9a4a22';

function loadFont(dataUrl: string): Font {
  return create(Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64'));
}

/** Leaves out any character the font cannot draw, so no empty boxes appear. */
function drawable(font: Font, text: string): string {
  return [...text].filter((ch) => font.hasGlyphForCodePoint(ch.codePointAt(0)!)).join('');
}

/** Width of `text` in pixels at `size`, with the font's own kerning. */
function measure(font: Font, text: string, size: number, tracking = 0): number {
  const run = font.layout(text);
  return (run.advanceWidth / font.unitsPerEm) * size + tracking * size * Math.max(run.glyphs.length - 1, 0);
}

const n = (v: number) => String(Math.round(v * 100) / 100);

/**
 * SVG path data for one line of text. `x` is the left edge, `y` the baseline,
 * `tracking` is extra letter spacing in em.
 */
function outline(font: Font, text: string, x: number, y: number, size: number, tracking = 0): string {
  const scale = size / font.unitsPerEm;
  const run = font.layout(text);
  let pen = x;
  let d = '';
  run.glyphs.forEach((glyph, i) => {
    const pos = run.positions[i];
    const px = (v: number) => n(pen + (pos.xOffset + v) * scale);
    const py = (v: number) => n(y - (pos.yOffset + v) * scale);
    for (const { command, args: a } of glyph.path.commands) {
      if (command === 'moveTo') d += `M${px(a[0])} ${py(a[1])}`;
      else if (command === 'lineTo') d += `L${px(a[0])} ${py(a[1])}`;
      else if (command === 'quadraticCurveTo') d += `Q${px(a[0])} ${py(a[1])} ${px(a[2])} ${py(a[3])}`;
      else if (command === 'bezierCurveTo')
        d += `C${px(a[0])} ${py(a[1])} ${px(a[2])} ${py(a[3])} ${px(a[4])} ${py(a[5])}`;
      else d += 'Z';
    }
    pen += pos.xAdvance * scale + tracking * size;
  });
  return d;
}

/** Breaks text into lines no wider than `maxWidth`. */
function wrap(font: Font, text: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (line && measure(font, next, size) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Largest size, from `start` down to `min`, at which the text fits on one line. */
function fitSize(font: Font, text: string, start: number, min: number, maxWidth: number, tracking = 0): number {
  const widthAtOne = measure(font, text, 1, tracking);
  return Math.max(min, Math.min(start, Math.floor(maxWidth / widthAtOne)));
}

function card(): string {
  const lora = loadFont(loraMediumData);
  const inter = loadFont(interRegularData);
  const interMedium = loadFont(interMediumData);

  // Name: Lora, as large as fits. It shrinks before it would ever clip.
  const NAME_TRACKING = -0.01; // same as the site's h1
  const name = drawable(lora, site.name);
  const nameSize = fitSize(lora, name, 104, 40, MAX_TEXT, NAME_TRACKING);

  // One sentence from the site settings, wrapped. Smaller if it would need more than two lines.
  const description = drawable(inter, site.description);
  let lineSize = 36;
  let lines = wrap(inter, description, lineSize, MAX_TEXT);
  while (lines.length > 2 && lineSize > 28) {
    lineSize -= 2;
    lines = wrap(inter, description, lineSize, MAX_TEXT);
  }
  if (lines.length > 3) {
    lines = lines.slice(0, 3);
    lines[2] = `${lines[2].replace(/[\s.,;:]+$/, '')}...`;
  }
  const lineHeight = Math.round(lineSize * 1.45);

  const domain = drawable(interMedium, new URL(site.url).host);
  const domainSize = fitSize(interMedium, domain, 28, 16, MAX_TEXT);

  // Vertical layout: rule, name, sentence as one block; the domain sits at the bottom.
  // 0.7 and 0.73 are the cap heights of Lora and Inter, so gaps are measured from the tops of capitals.
  const ruleY = 156;
  const nameBaseline = ruleY + 52 + Math.round(nameSize * 0.7);
  const firstLine = nameBaseline + 56 + Math.round(lineSize * 0.73);
  const domainBaseline = HEIGHT - 84;

  const paths = [
    `<path fill="${INK}" d="${outline(lora, name, MARGIN, nameBaseline, nameSize, NAME_TRACKING)}"/>`,
    ...lines.map(
      (line, i) =>
        `<path fill="${MUTED}" d="${outline(inter, line, MARGIN, firstLine + i * lineHeight, lineSize)}"/>`,
    ),
    `<path fill="${RUST}" d="${outline(interMedium, domain, MARGIN, domainBaseline, domainSize)}"/>`,
  ];

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">`,
    `<rect width="${WIDTH}" height="${HEIGHT}" fill="${PAPER}"/>`,
    `<rect x="${MARGIN}" y="${ruleY}" width="72" height="4" fill="${RUST}"/>`,
    ...paths,
    '</svg>',
  ].join('');
}

export const GET: APIRoute = async () => {
  const png = await sharp(Buffer.from(card()), { density: 72 })
    .resize(WIDTH, HEIGHT)
    .flatten({ background: PAPER })
    .png({ compressionLevel: 9 })
    .toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  });
};
