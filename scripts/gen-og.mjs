/**
 * Write public/images/og/*.jpg, the share card of every subpage: a picture of its top at 1200×630.
 * Needs Google Chrome and a built site being served:
 *   bun run build && bun run preview      then      node scripts/gen-og.mjs [http://localhost:3100] [name…]
 */
import { mkdir, readFile } from "node:fs/promises";

import { chromium } from "playwright-core";

const [base = "http://localhost:3100", ...only] = process.argv.slice(2);
const folder = new URL("../public/images/og/", import.meta.url);
await mkdir(folder, { recursive: true });

const sitemap = await readFile(new URL("../out/sitemap.xml", import.meta.url), "utf8");
const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(.*?)<\/loc>/g)]
  .map((match) => match[1])
  .filter((path) => !path.endsWith(".txt") && !path.startsWith("/use-cases/") && path !== "/");

const STYLE = `
  header, nav, .orbit { display: none !important; }
  main { padding-top: 26px; }
  html { scrollbar-width: none; }
`;

const browser = await chromium.launch({ channel: "chrome" });
const viewport = { width: 1200, height: 630 };
const still = await browser.newContext({ viewport, reducedMotion: "reduce" });
// Their scenes are the picture, and a scene is not drawn for reduced motion.
const moving = await browser.newContext({ viewport });

async function draw(path) {
  const name = path.split("/").filter(Boolean).join("-");
  if (only.length > 0 && !only.includes(name)) return;
  const compared = name.startsWith("compare-");
  const page = await (compared ? still : moving).newPage();
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: STYLE });
  await page.waitForTimeout(compared ? 600 : 3000);
  await page.screenshot({ path: new URL(`${name}.jpg`, folder).pathname, type: "jpeg", quality: 82 });
  await page.close();
}

const queue = [...paths];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let path = queue.shift(); path !== undefined; path = queue.shift()) await draw(path);
}));
await browser.close();
console.log(`wrote ${only.length || paths.length} cards`);
