/**
 * Checks a served static export in a real browser: every page at 14 widths, then the interactive parts.
 *   PLAYWRIGHT_PACKAGE=/path/to/node_modules/@playwright/test node scripts/check-site.mjs
 * PREVIEW_URL overrides http://localhost:3100. Makes no external calls and never opens the checkout.
 */
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PACKAGE ?? "@playwright/test");
const base = (process.env.PREVIEW_URL ?? "http://localhost:3100").replace(/\/$/, "");
const root = new URL(base).pathname.replace(/\/$/, "");
const WIDTHS = [320, 360, 390, 430, 600, 768, 1024, 1099, 1100, 1280, 1440, 1680, 1920, 2560];
const WORKERS = 6;
const failures = [];

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? "chrome" });

function watch(page, path) {
  page.setDefaultTimeout(6000);
  page.on("pageerror", (error) => failures.push(`${path}: ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) failures.push(`${path}: ${response.status()} ${response.url()}`);
  });
}

/** Text and controls that leave the screen or their card, or do not fit their own box. */
function measure() {
  const found = [];
  if (document.documentElement.scrollWidth > innerWidth) found.push(`page is ${document.documentElement.scrollWidth}px wide`);
  const scrolls = (element) => {
    for (let node = element.parentElement; node; node = node.parentElement) if (/auto|scroll/.test(getComputedStyle(node).overflowX)) return true;
    return false;
  };
  for (const element of document.querySelectorAll("h1,h2,h3,p,a,button,b,span,dt,dd,li,input,td,th")) {
    const box = element.getBoundingClientRect();
    if (box.width === 0 || element.closest(".sr-only,[aria-hidden=true],.folder-tab") || scrolls(element)) continue;
    const name = `${element.tagName} "${element.textContent.trim().slice(0, 30)}"`;
    if (box.right > innerWidth + 1 || box.left < -1) found.push(`${name} leaves the screen`);
    const card = element.parentElement?.closest(".card,.panel")?.getBoundingClientRect();
    if (card && (box.right > card.right + 1 || box.left < card.left - 1)) found.push(`${name} leaves its card`);
    if (/^(H1|H2|H3|A|DD)$/.test(element.tagName) && getComputedStyle(element).display !== "inline" && element.scrollWidth > element.clientWidth + 2) found.push(`${name} is cut`);
  }
  return [...new Set(found)].slice(0, 4);
}

async function checkWidths(paths) {
  for (let path = paths.shift(); path !== undefined; path = paths.shift()) {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    watch(page, path);
    await page.goto(base + path);
    await page.evaluate(() => document.fonts.ready);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(80);
      for (const problem of await page.evaluate(measure)) failures.push(`${path} at ${width}px: ${problem}`);
    }
    await page.close();
  }
}

async function checkControls() {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  watch(page, "controls");
  await page.goto(`${base}/`);
  const step = async (name, run) => {
    const passed = await run().catch((error) => error.message.split("\n")[0]);
    if (passed !== true) failures.push(`${name}: ${passed}`);
  };
  const price = page.locator("#pricing");

  await step("one checkout address", async () => {
    const hrefs = await page.locator('a[href*="buy.stripe.com"]').evaluateAll((links) => [...new Set(links.map((link) => link.href))]);
    return hrefs.length === 1;
  });
  await step("seat button", async () => {
    await page.getByLabel("One person more").click();
    return (await price.innerText()).includes("$319");
  });
  await step("seat slider", async () => {
    await page.getByLabel("Number of people").fill("50");
    return (await price.innerText()).includes("$1,450");
  });
  for (const name of ["Tables", "Workflows", "Visuals", "Routines", "Apps"]) {
    await step(`folder ${name}`, async () => {
      const label = page.locator(".folder-label", { hasText: name });
      await label.click();
      await page.waitForTimeout(1100);
      return page.locator(".folder", { has: label }).evaluate((folder) => {
        const box = folder.getBoundingClientRect();
        return folder.contains(document.elementFromPoint(box.left + box.width / 2, box.top + 200));
      });
    });
  }
  await step("permissions", async () => {
    await page.getByRole("group", { name: "Gmail", exact: true }).getByRole("button", { name: "Go" }).click();
    return page.getByText("Replies to customers", { exact: true }).isVisible();
  });
  await step("time of day", async () => {
    await page.getByLabel("Time of day").fill("26.25");
    return page.getByText("Tests are still running").isVisible();
  });
  await step("agent steps", async () => {
    await page.getByRole("button", { name: /^Share it/ }).click();
    return page.getByText("#purchasing").isVisible();
  });
  await step("comparison tile", async () => {
    await page.locator('a[href$="/compare/dify/"]').first().click();
    await page.waitForURL("**/compare/dify/");
    return (await page.locator("h1").innerText()).includes("Dify");
  });
  await step("footer links under the agents", async () => {
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(3000);
    await page.locator('footer a[href$="/product/#use-cases"]').click();
    await page.waitForURL("**/product/#use-cases");
    return true;
  });
  for (const [from, to] of [["use-cases", "/product/#use-cases"], ["subscriptions", "/cloud/#models"], ["rollout", "/cloud/#rollout"]]) {
    await step(`old address /${from}/`, async () => {
      await page.goto(`${base}/${from}/`);
      await page.waitForURL(`**${to}`);
      return page.locator(to.replace(/.*#/, "#")).isVisible();
    });
  }
  await page.close();

  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  watch(phone, "phone menu");
  await phone.goto(`${base}/`);
  await step("phone menu", async () => {
    await phone.getByRole("button", { name: /menu/i }).first().tap();
    await phone.getByRole("link", { name: "Compare", exact: true }).first().tap();
    await phone.waitForURL("**/compare/");
    return true;
  });
  await phone.close();
}

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname.replace(root, ""));
const count = paths.length;
await Promise.all([checkControls(), ...Array.from({ length: WORKERS }, () => checkWidths(paths))]);
await browser.close();

console.log(failures.length === 0 ? `${count} pages at ${WIDTHS.length} widths and all controls passed` : failures.join("\n"));
process.exitCode = failures.length === 0 ? 0 : 1;
