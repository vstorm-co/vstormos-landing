/** Run against a static build. Optional QA_SHOTS writes review frames outside the export. */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium, expect } = require(
  process.env.PLAYWRIGHT_PACKAGE ?? "@playwright/test",
);
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL ?? "chrome",
});
const shots = process.env.QA_SHOTS;
try {
  for (const width of [1440, 390, 320, 768, 1024]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
      hasTouch: width < 500,
    });
    const errors = [];
    page.setDefaultTimeout(7500);
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (response) => {
      if (response.url().startsWith(page.url()) && response.status() >= 400)
        errors.push(response.url());
    });
    await page.goto(process.env.PREVIEW_URL ?? "http://127.0.0.1:3100/");
    await page.evaluate(() => document.fonts.ready);
    const shot = async (label, selector) => {
      if (!shots || ![1440, 390, 320].includes(width)) return;
      const element = page.locator(selector);
      await element.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await page.waitForTimeout(300);
      await element.screenshot({
        path: shots + "/lab-" + label + "-" + width + ".jpg",
        quality: 88,
      });
    };
    const mascot = page.locator(".launch-mascot");
    if (width < 500) await mascot.tap();
    else await mascot.click();
    await expect(page.locator(".launch-agent")).toHaveText("Support Desk");
    if (width >= 1024) {
      await page.getByRole("button", { name: "Show Finance example" }).click();
      await expect(page.locator(".launch-agent")).toHaveText("Finance Analyst");
    }
    const panel = page.locator("#platform-panel");
    const go = async (id) => {
      const tab = page.locator("#platform-tab-" + id);
      await tab.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await tab.click();
      await panel.locator('[data-window="' + id + '"]').waitFor();
    };
    await go("agents");
    const button = (name) => panel.getByRole("button", { name, exact: true });
    await panel.getByRole("switch", { name: "Sandbox" }).click();
    await expect(panel.getByText("Draft", { exact: true })).toBeVisible();
    await button("Publish").click();
    await expect(panel).toContainText("Published · v8");
    await shot("agent", ".example-paper");
    await go("tables");
    await shot("table", "#platform-panel");
    const stage = panel.getByLabel("Stage for Baltic Logistics");
    await stage.selectOption("Won");
    await expect(panel.locator("tbody tr").first()).toContainText("You");
    await button("Value").click();
    await expect(panel.locator("tbody tr").first()).toContainText(
      "Nordic Steel",
    );
    await button("Board").click();
    await expect(panel.locator('[aria-label="Won"]')).toContainText(
      "Baltic Logistics",
    );
    await expect(panel.locator('[aria-label="Won"]')).toBeInViewport();
    await shot("board", ".example-paper");
    await button("List").click();
    await expect(stage).toHaveValue("Won");
    await button("Add record").click();
    await panel.getByLabel("Company", { exact: true }).fill("Aurora Packaging");
    await button("Add lead").click();
    await expect(panel.locator(".lead-create input:invalid")).toHaveCount(1);
    await panel.getByLabel("Company", { exact: true }).fill("Test Company");
    await button("Add lead").click();
    await button("Table").click();
    await expect(panel.locator("tbody tr")).toHaveCount(6);
    await expect(panel.getByLabel("Stage for Test Company")).toHaveValue("New");
    await button("Reset").click();
    await expect(panel.locator("tbody tr")).toHaveCount(5);
    await expect(stage).toHaveValue("Contacted");
    await go("control");
    await button("Reject").click();
    await expect(panel).toContainText("The email stays unsent.");
    await button("Reset").click();
    await button("Approve").click();
    await expect(panel).toContainText("The run can continue.");
    await go("computer");
    await button("Reject").click();
    await expect(panel.getByRole("status")).toHaveText("Rejected");
    const route = page.locator("#ownership .model-route");
    await route.getByRole("button", { name: "Fully local" }).click();
    await expect(route).toContainText("Ollama");
    await route.getByRole("button", { name: "Hosted" }).click();
    await expect(route).toContainText("Bedrock");
    await go("triggers");
    const first = panel.getByRole("switch").first();
    await first.click();
    await expect(first).toHaveAttribute("aria-checked", "false");
    if (width !== 320) {
      await shot("routes", "#ownership .model-route");
      await shot("plans", ".account-scene");
      await shot("cap", "#capabilities .kit-console");
    }
    const news = page.locator("#releases");
    const notes = news.getByRole("listitem").getByRole("link");
    await expect(notes).toHaveCount(6);
    const targets = new Set();
    for (const note of await notes.all()) {
      const version = (await note.locator("span").first().innerText()).slice(1);
      const target = new URL(await note.getAttribute("href"));
      assert.equal(target.pathname, "/agenticos/release-notes/");
      assert.equal(target.hash.split("-")[0], "#" + version.replaceAll(".", ""));
      assert.match(target.hash, /^#\d+-\d{4}-\d{2}-\d{2}$/);
      targets.add(target.href);
    }
    assert.equal(targets.size, await notes.count());
    const current = page.locator("nav a[aria-current]");
    for (const id of ["subscriptions", "releases"]) {
      const section = page.locator("#" + id);
      assert.equal(
        await section.evaluate((el) => {
          el.scrollIntoView({ block: "start" });
          return getComputedStyle(el.querySelector("[data-reveal]")).opacity;
        }),
        "1",
        "Reduced motion should not wait for an entrance animation",
      );
      await expect(page.locator("a.fixed[aria-label='Book a demo']")).toBeHidden();
      if (id === "subscriptions") {
        await expect(current).toHaveText("Subscriptions");
        await expect(page.locator("#subscriptions h3 svg")).toHaveCount(0);
      } else {
        await expect(current).toHaveText("Release notes");
      }
      if (shots && [1440, 390, 320].includes(width)) {
        await page.screenshot({ path: shots + "/lab-" + id + "-" + width + ".jpg", quality: 90 });
      }
    }
    await notes.first().focus();
    await page.keyboard.press("Tab");
    await expect(notes.nth(1)).toBeFocused();
    const more = page.locator("#control details").first();
    await more.locator("summary").click();
    await expect(more.locator("p")).toBeVisible();
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    await page.goto(new URL("#platform-tab-tables", page.url()).href);
    await expect(
      panel.getByRole("table", { name: "Sales leads" }),
    ).toBeVisible();
    if (width === 1440) {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: "instant" }),
      );
      await mascot.hover();
      await expect(mascot.locator("span")).toHaveCSS(
        "animation-name",
        "turn-a",
      );
      await expect
        .poll(() => mascot.evaluate((el) => Number(getComputedStyle(el).scale)))
        .toBeGreaterThan(1);
    }
    if (width === 320) {
      const reader = await browser.newPage({ javaScriptEnabled: false, viewport: { width, height: 900 } });
      await reader.goto(new URL("#subscriptions", page.url()).href);
      await expect(reader.locator("#subscriptions [data-reveal]").first()).toHaveCSS("opacity", "1");
      await reader.close();
    }
    assert.deepEqual(errors, []);
    console.log("Checked", width);
    await page.close();
  }
} finally {
  await browser.close();
}
