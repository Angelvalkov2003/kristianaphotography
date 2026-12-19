// Generates brand assets (navbar logo, favicons, social-share images) from the source logos.
// Usage: npm run brand-assets
import { rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const p = (...s) => path.join(root, ...s);

const SRC_ALPHA = p("public", "logo_nobg.webp"); // transparent background
const BG = { r: 0xf8, g: 0xf5, b: 0xf0 }; // #F8F5F0
const ACCENT = "#A69383";
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

const INK = { r: 0x1e, g: 0x1c, b: 0x1a }; // #1E1C1A
// Camera + "K" end at the stroke gap before the "r" (~216 px of the 798 px trimmed wordmark).
const MARK_WIDTH_RATIO = 216 / 798;
const FADE_RATIO = 0.16;

/** Trimmed RGBA buffer of the transparent logo. */
async function trimmedLogo() {
  const { data, info } = await sharp(SRC_ALPHA)
    .ensureAlpha()
    .trim({ threshold: 10 })
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

const fromRaw = ({ data, width, height }) =>
  sharp(data, { raw: { width, height, channels: 4 } });

/** Recolour every pixel to `rgb`, folding the original tone into alpha so grey strokes stay lighter. */
function recolour({ data, width, height }, rgb) {
  let minL = 255;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > 200) {
      const l = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      if (l < minL) minL = l;
    }
  }
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const l = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    const tone = Math.min(1, Math.max(0, (255 - l) / (255 - minL)));
    out[i] = rgb.r;
    out[i + 1] = rgb.g;
    out[i + 2] = rgb.b;
    out[i + 3] = Math.round(data[i + 3] * (0.35 + 0.65 * tone));
  }
  return { data: out, width, height };
}

/** Clears connected stroke fragments smaller than `minArea` px (e.g. the start of the "r" after the crop). */
function removeSmallIslands(rgba, width, height, minArea) {
  const seen = new Uint8Array(width * height);
  const solid = (i) => rgba[i * 4 + 3] > 8;
  for (let start = 0; start < width * height; start++) {
    if (seen[start] || !solid(start)) continue;
    const stack = [start];
    const comp = [];
    seen[start] = 1;
    while (stack.length) {
      const i = stack.pop();
      comp.push(i);
      const x = i % width;
      const y = (i - x) / width;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const n = ny * width + nx;
          if (!seen[n] && solid(n)) {
            seen[n] = 1;
            stack.push(n);
          }
        }
      }
    }
    if (comp.length < minArea) for (const i of comp) rgba[i * 4 + 3] = 0;
  }
}

async function navLogos(logo) {
  const pad = Math.round(logo.width * 0.02);
  const targetH = 240;
  const make = async (img, file) => {
    const padded = await fromRaw(img)
      .extend({ top: pad, bottom: pad, left: pad, right: pad, background: TRANSPARENT })
      .png()
      .toBuffer();
    return sharp(padded)
      .resize({ height: targetH, kernel: "lanczos3" })
      .webp({ quality: 95, alphaQuality: 100, effort: 6, smartSubsample: true })
      .toFile(p("public", file));
  };
  const dark = await make(logo, "logo-nav.webp");
  const light = await make(recolour(logo, BG), "logo-nav-light.webp");
  return { dark, light };
}

async function icons(logo) {
  const markW = Math.round(logo.width * MARK_WIDTH_RATIO);
  // Crop the camera + "K", recolour to ink (bolder strokes so it reads at 16–48 px),
  // and fade the right edge so the cut-through flourish lines dissolve instead of ending abruptly.
  const fadeFrom = Math.round(markW * (1 - FADE_RATIO));
  const out = Buffer.alloc(markW * logo.height * 4);
  for (let y = 0; y < logo.height; y++) {
    for (let x = 0; x < markW; x++) {
      const si = (y * logo.width + x) * 4;
      const di = (y * markW + x) * 4;
      const [r, g, b, a] = logo.data.subarray(si, si + 4);
      const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const tone = Math.min(1, (255 - l) / 200);
      const fade = x < fadeFrom ? 1 : 1 - (x - fadeFrom) / (markW - fadeFrom);
      out[di] = INK.r;
      out[di + 1] = INK.g;
      out[di + 2] = INK.b;
      out[di + 3] = Math.round(a * Math.pow(tone, 0.6) * Math.pow(fade, 1.4));
    }
  }
  removeSmallIslands(out, markW, logo.height, 400);
  const mark = await fromRaw({ data: out, width: markW, height: logo.height })
    .png()
    .toBuffer()
    .then((b) => sharp(b).trim({ threshold: 10 }).png().toBuffer());

  const write = async (size, file, padRatio) => {
    const inner = Math.round(size * (1 - padRatio * 2));
    const m = await sharp(mark)
      .resize({ width: inner, height: inner, fit: "inside", kernel: "lanczos3" })
      .toBuffer();
    return sharp({ create: { width: size, height: size, channels: 4, background: { ...BG, alpha: 1 } } })
      .composite([{ input: m, gravity: "center" }])
      .flatten({ background: BG })
      .png({ compressionLevel: 9 })
      .toFile(file);
  };

  const icon = await write(512, p("app", "icon.png"), 0.1);
  const apple = await write(180, p("app", "apple-icon.png"), 0.14);
  const preview = process.env.BRAND_PREVIEW_DIR
    ? await write(48, path.join(process.env.BRAND_PREVIEW_DIR, "icon-48.png"), 0.06)
    : null;
  return { icon, apple, preview };
}

async function socialImages(logo) {
  const W = 1200;
  const H = 630;
  const logoW = 760;
  const logoBuf = await fromRaw(logo).resize({ width: logoW, kernel: "lanczos3" }).png().toBuffer();
  const inset = 28;
  const frame = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${inset + 0.5}" y="${inset + 0.5}" width="${W - inset * 2 - 1}" height="${H - inset * 2 - 1}"
        fill="none" stroke="${ACCENT}" stroke-width="1" stroke-opacity="0.75"/>
    </svg>`
  );
  const base = () =>
    sharp({ create: { width: W, height: H, channels: 3, background: BG } })
      .composite([
        { input: frame, top: 0, left: 0 },
        { input: logoBuf, gravity: "center" },
      ])
      .png({ compressionLevel: 9, palette: true, quality: 100, colours: 256, dither: 0.5 });
  const og = await base().toFile(p("app", "opengraph-image.png"));
  const tw = await base().toFile(p("app", "twitter-image.png"));
  return { og, tw };
}

const logo = await trimmedLogo();
const nav = await navLogos(logo);
const ico = await icons(logo);
const social = await socialImages(logo);
await rm(p("app", "favicon.ico"), { force: true });

const fmt = (name, i) => `${name.padEnd(28)} ${i.width}x${i.height}  ${(i.size / 1024).toFixed(1)} KB`;
console.log(
  [
    fmt("public/logo-nav.webp", nav.dark),
    fmt("public/logo-nav-light.webp", nav.light),
    fmt("app/icon.png", ico.icon),
    fmt("app/apple-icon.png", ico.apple),
    fmt("app/opengraph-image.png", social.og),
    fmt("app/twitter-image.png", social.tw),
    `logo-nav aspect ratio: ${(nav.dark.width / nav.dark.height).toFixed(4)}`,
  ].join("\n")
);
