#!/usr/bin/env node
/**
 * Generate ATS logo assets: ats@1x/2x/3x.png and .webp from a source image.
 * Place source as: public/clients/ats logo.jpeg OR public/clients/ats-source.png
 * Run: node scripts/generate-ats-assets.mjs
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const CLIENTS_DIR = join(ROOT, "public", "clients");

const SOURCE_NAMES = ["ats logo.jpeg", "ats logo.jpg", "ats-source.png", "ats-source.jpeg"];
const WIDTHS = [240, 480, 720]; // 1x, 2x, 3x

async function main() {
  let sourcePath = null;
  for (const name of SOURCE_NAMES) {
    const p = join(CLIENTS_DIR, name);
    if (existsSync(p)) {
      sourcePath = p;
      break;
    }
  }
  if (!sourcePath) {
    console.error("Source not found. Place one of these in public/clients/:", SOURCE_NAMES.join(", "));
    process.exit(1);
  }

  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    console.error("Install sharp: npm install --save-dev sharp");
    process.exit(1);
  }

  const buf = readFileSync(sourcePath);
  mkdirSync(CLIENTS_DIR, { recursive: true });

  for (const w of WIDTHS) {
    const density = (w / 240) * 1;
    const pngPath = join(CLIENTS_DIR, `ats@${w === 240 ? "1" : w === 480 ? "2" : "3"}x.png`);
    const webpPath = join(CLIENTS_DIR, `ats@${w === 240 ? "1" : w === 480 ? "2" : "3"}x.webp`);
    const pipeline = sharp(buf).resize(w, null, { withoutEnlargement: true });
    await pipeline.png().toFile(pngPath);
    await sharp(buf).resize(w, null, { withoutEnlargement: true }).webp().toFile(webpPath);
    console.log("Written:", pngPath, webpPath);
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
