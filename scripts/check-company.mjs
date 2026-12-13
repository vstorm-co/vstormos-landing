/** Run against a static export, optionally passing PLAYWRIGHT_PACKAGE and PREVIEW_URL. */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium, expect } = require(process.env.PLAYWRIGHT_PACKAGE ?? "@playwright/test");
const base = process.env.PREVIEW_URL ?? "http://127.0.0.1:3100/";
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? "chrome" });

try {
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(7500);
  const errors = [];
  const turns = [];
  page.on("request", (req) => {
    if (req.url().includes("/crew/turn/")) turns.push(req.url());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.url().startsWith(base) && r.status() >= 400) errors.push(r.url());
  });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const agent = page.locator(".crew-bio a");
  const chat = page.locator(".launch-agent");
  await page.goto(base);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("video")).toHaveCount(0);
  await page.locator(".crew-menus summary", { hasText: "Solutions" }).click();
  await expect(page.getByRole("link", { name: "Sales workflow", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".crew-menus details[open]")).toHaveCount(0);

  for (const [width, height] of [
    [1440, 900],
    [1920, 1080],
    [1280, 720],
    [1024, 768],
    [768, 1024],
    [720, 900],
    [390, 844],
    [320, 660],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => window.scrollTo(0, 0));
    for (const name of ["Support Desk", "Dispatch", "People Partner", "Sales Assistant", "Finance Analyst"]) {
      await button("Next agent").click();
      await expect(agent).toHaveText(name);
      await expect(chat).toHaveText(name);
      const thumb = page.locator(".crew-steps [aria-pressed=true] img");
      const portrait = await thumb.getAttribute("src");
      await expect(page.locator(".launch-mascot img")).toHaveAttribute("src", portrait);
      await expect(page.locator(".crew-player img")).toHaveAttribute("src", portrait);
      if (width <= 950) {
        const mobileAnswer = page.locator(".crew-answer");
        await expect(mobileAnswer).toBeVisible();
        await expect(mobileAnswer).toContainText(await page.locator(".crew-bio p").innerText());
      }
      const issues = await page.locator(".crew-stage").evaluate((el) => {
        const rect = (selector) => el.querySelector(selector).getBoundingClientRect();
        const stage = el.getBoundingClientRect();
        const p = rect(".crew-profile");
        const copy = rect(".crew-intro-copy");
        const result = rect(".crew-bio p");
        const title = rect(".crew-title strong");
        return [
          document.documentElement.scrollWidth > innerWidth && "horizontal scroll",
          p.bottom > stage.bottom && "profile cropped",
          result.bottom > p.bottom + 1 && "result cropped",
          el.querySelector(".crew-bio p").scrollWidth > el.querySelector(".crew-bio p").clientWidth + 1 &&
            "result overflow",
          copy.bottom > stage.bottom && "copy cropped",
          copy.left < p.right &&
            copy.right > p.left &&
            copy.top < p.bottom &&
            copy.bottom > p.top &&
            "text overlap",
          title.right > stage.right + 1 && "title cropped",
        ].filter(Boolean);
      });
      assert.deepEqual(issues, [], `${name} at ${width}px, ${issues.join(", ")}`);
    }
    await button("Previous agent").press("ArrowLeft");
    await expect(agent).toHaveText("Sales Assistant");
    await button("Select Finance").click();
    await expect(agent).toHaveText("Finance Analyst");
  }
  const stage = page.locator(".crew-stage");
  await stage.dispatchEvent("pointerdown", { pointerType: "touch", clientX: 228 });
  await stage.dispatchEvent("pointerup", { pointerType: "touch", clientX: 90 });
  await expect(agent).toHaveText("Support Desk");
  await button("Select Sales").click();
  await page.locator(".crew-answer").click();
  await expect(page).toHaveURL(/#in-action$/);
  await expect(page.locator(".launch-record")).toContainText("£3,400");
  await button("Show Finance example").click();
  await expect(agent).toHaveText("Finance Analyst");
  for (const [time, result] of [
    ["22:00", "ledger"],
    ["07:00", "$7,600"],
    ["18:00", "finish"],
  ]) {
    await button(time).click();
    await expect(page.locator(".shift-result")).toContainText(result);
  }
  await expect(page.locator(".shift video")).toHaveCount(0);
  for (const [action, result] of [
    ["Approve quote", "can go out"],
    ["Decline", "stays with Sales"],
  ]) {
    await button("Check stock").click();
    await expect(page.locator(".sales-panel")).toContainText("52 chairs");
    await button("Prepare quote").click();
    await expect(page.locator(".sales-panel")).toContainText("£3,400");
    await button(action).click();
    await expect(page.locator(".sales-panel")).toContainText(result);
    await expect(page.locator(".sales-track img")).toHaveCount(5);
    await page
      .locator(".sales-track img")
      .evaluateAll((images) => Promise.all(images.map((img) => img.decode())));
    await page.locator(".sales-actions button").first().click();
  }
  const approval = page.getByRole("switch", { name: "Send a quote" });
  await expect(approval).toBeChecked();
  await approval.click();
  await expect(approval).not.toBeChecked();
  await expect(page.locator(".approval-example")).toContainText("One action");
  await page.setViewportSize({ width: 1440, height: 900 });
  assert.equal(turns.length, 0, "Reduced motion should not download turntable views");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(page.locator("#top")).not.toHaveAttribute("data-offscreen", "");
  await expect(page.locator(".crew-player .crew-body")).toHaveCSS("animation-name", "crew-hover");
  await page.mouse.move(1100, 390);
  await expect
    .poll(() =>
      page.locator(".crew-stage").evaluate((el) => parseFloat(el.style.getPropertyValue("--look-x"))),
    )
    .toBeGreaterThan(0);
  const portrait = page.locator(".crew-player canvas");
  await expect(portrait).toBeVisible();
  await expect
    .poll(() => portrait.evaluate((el) => el.getContext("2d").getImageData(280, 220, 1, 1).data[3]))
    .toBeGreaterThan(0);
  await page.mouse.move(50, 220);
  await expect(portrait).toBeHidden();
  await expect.poll(() => turns.length).toBe(1);
  await agent.click();
  await expect(page).toHaveURL(/#in-action$/);
  await page.locator(".shift").evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "center" }));
  const clip = page.locator(".shift video");
  await expect.poll(() => clip.evaluate((v) => v.currentTime)).toBeGreaterThan(0);
  await button("Pause timeline").click();
  await expect(clip).toHaveCount(0);
  await button("Play timeline").click();
  await expect(clip).toHaveCount(1);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(clip).toHaveCount(0);
  const sales = page.locator("#sales-flow");
  await sales
    .locator(".sales-track")
    .evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  for (const step of ["inquiry", "stock", "review", "approved", "inquiry"]) {
    await expect(sales).toHaveAttribute("data-step", step, { timeout: 6200 });
  }
  await button("Pause sales workflow").click();
  await expect(sales).toHaveAttribute("data-running", "false");
  await button("Try it yourself").click();
  await sales.getByRole("slider").press("End");
  await button("Check stock").click();
  await button("Quote for 52").click();
  await expect(sales).toContainText("£4,420");
  await button("Resume sales workflow").click();
  await expect(sales).toHaveAttribute("data-running", "true");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(sales).toHaveAttribute("data-running", "false");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".launch-record").click();
  const file = page.locator(".work-file");
  await expect(file).toBeVisible();
  await file.getByText("Draft", { exact: true }).click();
  await file.getByRole("textbox").fill("Check this with the team.");
  await page.keyboard.press("Escape");
  await expect(file).toBeHidden();
  await page.locator(".launch-composer").click();
  await expect(file.getByRole("textbox")).toHaveValue("Check this with the team.");
  await button("Close document").click();

  await button("Fully local").click();
  await expect(page.locator(".model-route")).toHaveAttribute("data-local", "true");
  await button("Hosted").click();
  await expect(page.locator(".model-route")).toHaveAttribute("data-local", "false");
  const groups = page.locator(".kit-buttons button");
  await expect(groups).toHaveCount(6);
  for (const group of await groups.all()) {
    await group.click();
    await expect(group).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".kit-stage [data-selected=true]")).toHaveCount(1);
    await expect(page.locator("#kit-detail h3")).not.toBeEmpty();
  }

  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const keys = page.locator(".connection-keys button");
    await expect(keys).toHaveCount(18);
    for (const key of await keys.all()) {
      await key.click();
      await expect(page.locator(".connection-screen strong")).toHaveText(
        await key.getAttribute("aria-label"),
      );
    }
    await expect.poll(() => page.locator("#coding").evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
    for (const pick of await page.locator(".code-picks button").all()) {
      await pick.click();
      await expect(pick).toHaveAttribute("aria-pressed", "true");
      assert(
        await page.locator(".code-lens").evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
        "Coding example overflow",
      );
    }
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
  for (const path of [
    "product/",
    "subscriptions/",
    "rollout/",
    "developers/",
    "compare/",
    "compare/chatgpt-enterprise/",
    "use-cases/",
    "use-cases/ai-shopping-assistant/",
    "privacy/",
    "privacy/ios/",
  ]) {
    const response = await page.goto(new URL(path, base).href);
    assert.equal(response.status(), 200, path);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await expect.poll(
        () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
        {message: path + " at " + width},
      ).toBeLessThanOrEqual(1);
    }
    if (!path.startsWith("privacy/")) {
      const nav = page.locator("nav.crew-bar");
      for (const hash of ["#pricing", "#desktop-install"]) {
        assert(
          await nav
            .locator("a")
            .evaluateAll((as, target) => as.some((a) => a.href === target), new URL(hash, base).href),
          path + hash,
        );
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log("Company landing checks passed");
} finally {
  await browser.close();
}
