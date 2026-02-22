#!/usr/bin/env node
/**
 * Generate FORSAR, iClub, Oil Transit logo assets (1x/2x/3x PNG + WebP).
 * Place sources in public/clients/:
 *   forsar_logo.png, icl.png, 1749587_company_logo_1.png
 * Run: node scripts/generate-forsar-iclub-oil-transit.mjs
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const CLIENTS_DIR = join(ROOT, "public", "clients");

const SOURCES = [
  { src: "forsar_logo.png", slug: "forsar" },
  { src: "icl.png", slug: "iclub" },
  { src: "1749587_company_logo_1.png", slug: "oil-transit" },
];

const WIDTHS = [240, 480, 720]; // 1x, 2x, 3x
const DENSITIES = ["1x", "2x", "3x"];

async function main() {
  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    console.error("Install sharp: npm install --save-dev sharp");
    process.exit(1);
  }

  mkdirSync(CLIENTS_DIR, { recursive: true });

  for (const { src, slug } of SOURCES) {
    const srcPath = join(CLIENTS_DIR, src);
    if (!existsSync(srcPath)) {
      console.warn("Skip", slug, "- source not found:", src);
      continue;
    }
    const buf = readFileSync(srcPath);
    for (let i = 0; i < WIDTHS.length; i++) {
      const w = WIDTHS[i];
      const d = DENSITIES[i];
      const pngPath = join(CLIENTS_DIR, `${slug}@${d}.png`);
      const webpPath = join(CLIENTS_DIR, `${slug}@${d}.webp`);
      await sharp(buf).resize(w, null, { withoutEnlargement: true }).png().toFile(pngPath);
      await sharp(buf).resize(w, null, { withoutEnlargement: true }).webp().toFile(webpPath);
      console.log(slug, d, "->", pngPath, webpPath);
    }
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
