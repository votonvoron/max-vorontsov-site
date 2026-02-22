#!/usr/bin/env node
/**
 * Fetch client logos: fetch HTML from candidate URLs, extract img/svg,
 * download best asset to public/clients/, update src/data/clients.ts.
 *
 * Usage: node scripts/fetch-client-logos.mjs
 */

import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const CLIENTS_DIR = join(ROOT, "public", "clients");
const DATA_TS = join(ROOT, "src", "data", "clients.ts");

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

/** Candidates: slug -> { name, href?, pageUrls[] } — pages to fetch and parse for logo */
const CANDIDATES = [
  { slug: "ats", name: "АТС", href: "https://ats.ua", pageUrls: ["https://ats.ua", "https://web.archive.org/web/20220000000000/https://ats.ua"] },
  { slug: "ring-group", name: "Ring Group", pageUrls: ["https://ringroup.com.ua", "https://ring-group.com.ua"] },
  { slug: "agroimpuls", name: "Агроімпульс", pageUrls: [] },
  { slug: "dvigatel", name: "Завод «Двигатель»", note: "пізніше «Форсар»", pageUrls: ["https://forsar-motorist.ru"] },
  { slug: "biol", name: "БІОЛ", href: "https://biol.ua", pageUrls: ["https://biol.ua", "https://biol.com.ua/en/"], directUrls: ["https://biol.ua/image/catalog/logo.png", "https://biol.com.ua/image/catalog/logo.png"] },
  { slug: "iclub", name: "iClub", pageUrls: [] },
  { slug: "poruch", name: "Poruch", note: "CoopGroup", pageUrls: [] },
  { slug: "tuman-lounge", name: "Tuman Lounge", pageUrls: [] },
  { slug: "oil-transit", name: "Oil Transit", pageUrls: [] },
  { slug: "water-for-life", name: "Water for Life", note: "Обухів", pageUrls: [] },
  { slug: "court-master", name: "Court Master", pageUrls: [] },
  { slug: "simple-mania", name: "Simple Mania", pageUrls: [] },
  { slug: "77-rally-team", name: "77 Rally Team", pageUrls: ["https://dmitrij-sribnyj.com"] },
  { slug: "feromax-protect", name: "Feromax Protect", note: "Мелітополь", pageUrls: [] },
  { slug: "23-zhovtnya", name: "Завод «23 жовтня»", pageUrls: [] },
];

function resolveUrl(src, base) {
  try {
    return new URL(src, base).href;
  } catch {
    return null;
  }
}

/** Extract logo-like URLs from HTML */
function extractLogoUrls(html, baseUrl) {
  const urls = new Set();
  const base = baseUrl.replace(/\/?$/, "/");

  // <img src="...">
  const imgRe = /<img[^>]+src=["']([^"']+)["']/gi;
  let m;
  while ((m = imgRe.exec(html)) !== null) {
    const src = m[1].trim();
    if (/\.(svg|png|webp)/i.test(src) || /logo|brand|header|res\.weblium/i.test(src)) {
      const full = resolveUrl(src, base);
      if (full) urls.add(full);
    }
  }

  // <source srcset="..."> or src="..."
  const sourceRe = /<source[^>]+(?:srcset|src)=["']([^"']+)["']/gi;
  while ((m = sourceRe.exec(html)) !== null) {
    const raw = m[1].split(",")[0].trim().split(/\s+/)[0];
    const full = resolveUrl(raw, base);
    if (full && /\.(svg|png|webp)/i.test(full)) urls.add(full);
  }

  // Weblium CDN pattern
  const webliumRe = /(https?:\/\/res\d?\.weblium\.site\/[^\s"']+\.(?:svg|png|webp))/gi;
  while ((m = webliumRe.exec(html)) !== null) urls.add(m[1]);

  // Tilda CDN
  const tildaRe = /(https?:\/\/[^\s"']*tildacdn[^\s"']+\.(?:svg|png|webp))/gi;
  while ((m = tildaRe.exec(html)) !== null) urls.add(m[1]);

  return [...urls];
}

/** Exclude known non-logo URLs */
function isBadLogoUrl(url) {
  const u = url.toLowerCase();
  return (
    u.includes("archive.org/_static") ||
    u.includes("toolbar") ||
    u.includes("dummy.xtemos") ||
    u.includes("phone-icon") ||
    u.includes("alternative-energy")
  );
}

async function fetchHtml(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "text/html,*/*" },
      redirect: "follow",
    });
    if (!res.ok) return { ok: false, html: null };
    return { ok: true, html: await res.text(), url: res.url };
  } catch (e) {
    return { ok: false, html: null };
  }
}

async function fetchImage(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "image/*,*/*" },
      redirect: "follow",
    });
    if (!res.ok) return null;
    const ct = res.headers.get("content-type") || "";
    if (!/image\/(svg|png|webp)/i.test(ct)) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 80) return null;
    return { buf, ext: ct.includes("svg") ? "svg" : ct.includes("webp") ? "webp" : "png" };
  } catch {
    return null;
  }
}

async function tryDirectAndPages(candidate) {
  const { slug, directUrls, pageUrls } = candidate;
  const toTry = [...(directUrls || [])];

  for (const pageUrl of pageUrls || []) {
    const { html, url: finalUrl } = await fetchHtml(pageUrl);
    if (html) {
      const extracted = extractLogoUrls(html, finalUrl || pageUrl);
      toTry.push(...extracted);
    }
  }

  for (const url of toTry) {
    if (isBadLogoUrl(url)) continue;
    const img = await fetchImage(url);
    if (img) {
      const ext = img.ext;
      const path = join(CLIENTS_DIR, `${slug}.${ext}`);
      mkdirSync(CLIENTS_DIR, { recursive: true });
      writeFileSync(path, img.buf);
      return { success: true, url, file: `/clients/${slug}.${ext}` };
    }
  }
  return { success: false, reason: "NOT FOUND" };
}

function escapeStr(s) {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
}

function generateClientsTs(results) {
  const lines = [
    `/**`,
    ` * Client logos for the "Клієнти" section.`,
    ` * Updated by scripts/fetch-client-logos.mjs`,
    ` */`,
    `export type ClientLogo = {`,
    `  name: string;`,
    `  href?: string;`,
    `  logo?: string;`,
    `  note?: string;`,
    `};`,
    ``,
    `export const CLIENTS: ClientLogo[] = [`,
  ];

  for (const r of results) {
    const { name, href, note, logo } = r;
    const parts = [`name: "${escapeStr(name)}"`];
    if (href) parts.push(`href: "${escapeStr(href)}"`);
    if (logo) parts.push(`logo: "${logo}"`);
    let noteStr = note || "";
    if (!logo) noteStr = noteStr ? noteStr + ". logo not found yet" : "logo not found yet";
    parts.push(`note: "${escapeStr(noteStr)}"`);
    lines.push("  { " + parts.join(", ") + " },");
  }

  lines.push(
    `];`,
    ``,
    `/** Персональні проєкти / конкурс — без логотипів */`,
    `export const CLIENTS_EXTRA: { name: string; work: string }[] = [`,
    `  { name: "Максим Коваль", work: "Дизайн авто · оклейка (wrap)" },`,
    `  { name: "Сергій Кривцов", work: "Дизайн авто · оклейка (wrap)" },`,
    `  { name: "Департамент поліції України", work: "Конкурс — концепт-дизайн службових авто (ліврея)" },`,
    `];`,
    ``
  );
  return lines.join("\n");
}

async function main() {
  const report = [];
  const results = [];

  for (const c of CANDIDATES) {
    const { slug, name, href, note } = c;
    const out = await tryDirectAndPages(c);
    if (out.success) {
      report.push({ slug, name, status: "OK", url: out.url, file: out.file });
      results.push({ name, href, note, logo: out.file });
    } else {
      report.push({ slug, name, status: out.reason || "NOT FOUND" });
      results.push({ name, href, note, logo: null });
    }
  }

  writeFileSync(DATA_TS, generateClientsTs(results), "utf8");

  console.log("\n=== Звіт збору логотипів клієнтів ===\n");
  const ok = report.filter((r) => r.status === "OK");
  const failed = report.filter((r) => r.status !== "OK");
  console.log("Знайдено (" + ok.length + "):");
  ok.forEach((r) => console.log("  ", r.slug, "->", r.file, "<-", r.url));
  console.log("\nНе знайдено (" + failed.length + "):");
  failed.forEach((r) => console.log("  ", r.slug, r.status));
  console.log("\nОновлено:", DATA_TS, "\n");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
