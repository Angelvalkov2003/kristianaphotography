// Converts JPG/JPEG/PNG photos in public/ to optimized WebP.
// - Longest side is capped at MAX_SIZE px (smaller photos keep their size).
// - EXIF orientation is applied, metadata (GPS, camera data) is stripped.
// - File names become URL-friendly: "DSC_0700-2 copy.jpg" -> "dsc_0700-2.webp".
// - The original file is moved to originals/ (same sub-folder), which is
//   gitignored, so nothing is lost and the repo stays small.
// Run: npm run images
import { readdir, mkdir, rename, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const ORIGINALS_DIR = path.join(ROOT, "originals");
const MAX_SIZE = 2560;
const QUALITY = 82;
const SOURCE_EXT = new Set([".jpg", ".jpeg", ".png"]);

function webpName(file) {
  const base = path
    .parse(file)
    .name.toLowerCase()
    .replace(/\s+copy$/, "")
    .trim()
    .replace(/\s+/g, "-");
  return `${base}.webp`;
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
let before = 0;
let after = 0;
let count = 0;

for await (const file of walk(PUBLIC_DIR)) {
  if (!SOURCE_EXT.has(path.extname(file).toLowerCase())) continue;

  const target = path.join(path.dirname(file), webpName(path.basename(file)));
  const original = path.join(ORIGINALS_DIR, path.relative(PUBLIC_DIR, file));

  await sharp(file)
    .rotate()
    .resize({ width: MAX_SIZE, height: MAX_SIZE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6, smartSubsample: true })
    .toFile(target);

  const inSize = (await stat(file)).size;
  const outSize = (await stat(target)).size;
  before += inSize;
  after += outSize;
  count++;

  await mkdir(path.dirname(original), { recursive: true });
  await rename(file, original);

  console.log(`${path.relative(ROOT, file)} -> ${path.relative(ROOT, target)}  ${kb(inSize)} -> ${kb(outSize)}`);
}

if (count === 0) console.log("No new JPG/PNG files in public/.");
else console.log(`\n${count} photos: ${kb(before)} -> ${kb(after)}`);
