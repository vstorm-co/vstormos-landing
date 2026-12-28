/** Regression checks against the local static export, using the same tooling as check-workflow-motion.mjs. */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium, expect } = require(process.env.PLAYWRIGHT_PACKAGE ?? "@playwright/test");
const base = process.env.PREVIEW_URL ?? "http://127.0.0.1:3100/";
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(base);
  await expect(page.locator("#integrations")).toHaveAttribute("data-offscreen", "");
  await expect(page.locator(".launch-track")).toHaveCSS("animation-play-state", "running");
  await expect(page.locator("h1 strong")).toHaveCSS("font-family", /inter/i);
  await page.mouse.move(60, 420);
  assert.notEqual(await page.locator("body").evaluate((body) => getComputedStyle(body).cursor), "none");

  // A wheel gesture must belong to the browser. The document must not keep drifting once it ends.
  await page.evaluate(() => {
    document.addEventListener("wheel", (event) => {
      queueMicrotask(() => {
        document.body.dataset.wheel = event.defaultPrevented ? "prevented" : "native";
      });
    }, { once: true, passive: true });
  });
  await page.mouse.wheel(0, 320);
  await expect(page.locator("body")).toHaveAttribute("data-wheel", "native");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  await expect(page.locator("header.fixed")).not.toHaveClass(/bg-transparent/);
  const movement = await page.evaluate(async () => {
    const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
    for (let i = 0; i < 6; i++) await frame();
    const position = scrollY;
    for (let i = 0; i < 15; i++) await frame();
    return Math.abs(scrollY - position);
  });
  assert.ok(movement < 2, "Unexpected scroll drift after a wheel event");

  const nav = page.getByRole("navigation", { name: "Main", exact: true });
  for (const id of ["control", "integrations", "pricing"]) {
    if (id !== "pricing") await nav.locator("summary", { hasText: "Product" }).click();
    await nav.locator('.crew-menus a[href="#' + id + '"]').click();
    await expect.poll(() => page.locator("#" + id).evaluate((el) => Math.round(el.getBoundingClientRect().top)))
      .toBe(88);
    await expect(nav.locator('a[aria-current="true"]')).toHaveAttribute("href", "#" + id);
    await expect(page.locator(".launch-track")).toHaveCSS("animation-play-state", "paused");
    const demo = nav.getByRole("link", { name: "Book a demo" });
    await expect(demo).toBeInViewport();
    await expect(page.locator("a.fixed[aria-label='Book a demo']")).toHaveCount(0);
  }
  // The overnight story is a still; the quote plays by itself and offers no player.
  await expect(page.locator("#after-hours").locator("video, button")).toHaveCount(0);
  const sales = page.locator("#sales-flow");
  await sales.scrollIntoViewIfNeeded();
  await page.locator(".sales-track").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect(sales.locator("button")).toHaveCount(0);
  for (const step of ["stock", "review", "approved", "inquiry"]) {
    await expect(sales).toHaveAttribute("data-step", step, { timeout: 6000 });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await nav.getByRole("link", { name: "AgenticOS home" }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.locator("#top")).not.toHaveAttribute("data-offscreen", "");
  await expect(page.locator(".launch-mascot span")).toBeHidden();
  await nav.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  await expect(nav.getByRole("button", { name: "Open menu" })).toBeVisible();
  await page.getByRole("button", { name: /Watch the film/ }).click();
  const video = page.locator("dialog[open] video");
  await expect.poll(() => video.evaluate((v) => v.currentTime), { timeout: 15000 }).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(video).toHaveCount(0);
  await page.goto(new URL("subscriptions/", base).href);
  const switcher = page.getByRole("group", { name: "Model usage examples" });
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await switcher.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect(page.locator("a.fixed").filter({ hasText: "Book a demo" })).toBeHidden();
    for (const name of ["Workflows", "Spend", "Personal chats"]) {
      const button = switcher.getByRole("button", { name, exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      if (name === "Personal chats") await expect(page.locator(".accounts-window")).toBeVisible();
      else await page.locator(".account-frame a img").evaluate((image) => image.decode());
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
  }
  assert.deepEqual(errors, []);
  console.log("Verified native scrolling, section navigation, off-screen animation, mobile menu and film.");
} finally {
  await browser.close();
}
