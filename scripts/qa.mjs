import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const url =
  process.env.QA_URL ?? "http://127.0.0.1:4173/Atotis-medical-center/";
const dir = process.env.QA_DIR ?? ".";
mkdirSync(dir, { recursive: true });
const executablePath =
  process.env.CHROMIUM_PATH ||
  (!existsSync(chromium.executablePath()) && existsSync("/usr/bin/chromium")
    ? "/usr/bin/chromium"
    : undefined);
const errors = [];
async function verify(browser, width, height, mode = "interactive") {
  const mobile = width <= 760;
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: mode === "static" ? "reduce" : "no-preference",
  });
  page.setDefaultTimeout(12000);
  const l = (selector) => page.locator(selector);
  const click = (selector) => l(selector).click();
  const shot = (name, fullPage = false) =>
    page.screenshot({
      path: join(dir, "qa-" + width + "-" + name + ".png"),
      fullPage,
    });
  const overflow = async () => {
    const sizes = await page.evaluate(() => [
      innerWidth,
      document.documentElement.scrollWidth,
    ]);
    assert.deepEqual(sizes, [width, width], "Horizontal overflow at " + width);
  };
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  page.on("requestfailed", (r) => {
    if (r.failure()?.errorText !== "net::ERR_ABORTED") errors.push(r.url());
  });
  try {
    assert.equal(
      (await page.goto(url, { waitUntil: "networkidle" })).status(),
      200,
    );
    await page.evaluate(() => document.fonts.ready);
    assert.equal(
      (await l("h1").innerText()).replace(/\s+/g, " "),
      "La cura comincia dall’ascolto.",
    );
    await overflow();
    assert(
      await l("figcaption").evaluateAll(
        (captions) =>
          captions.length === 2 &&
          captions.every((element) => {
            const bounds = element.getBoundingClientRect();
            const frame = element.closest("figure").getBoundingClientRect();
            return (
              bounds.top >= frame.top - 1 && bounds.bottom <= frame.bottom + 1
            );
          }),
      ),
      "A photo caption escaped its figure",
    );
    const ready = "#home canvas[data-ready]";
    if (mode !== "interactive") {
      assert.equal(await l(ready).count(), 0);
      assert(
        !requests.some(
          (r) => r.includes("/renderer") || r.includes("three.js"),
        ),
      );
      assert(
        await l(".arch img")
          .first()
          .evaluate((i) => i.naturalWidth > 0),
      );
      await shot(mode);
      await click(".find");
      assert(
        await l(".search input")
          .first()
          .evaluate((i) => document.activeElement === i),
      );
      await l(".search input").first().fill("apparecchio");
      assert.equal(await l(".service").count(), 1);
      console.log("PASS", width, mode);
      return;
    }
    await l(ready).waitFor();
    await page.waitForTimeout(1100);
    assert(
      await l("#home img").evaluate((i) => i.complete && i.naturalWidth > 0),
    );
    await shot("home");
    if (width === 1440) {
      const area = l("#home canvas");
      const atRest = await area.screenshot();
      await area.hover({ position: { x: 120, y: 145 } });
      await page.waitForTimeout(1250);
      const moved = await area.screenshot();
      assert(!atRest.equals(moved), "No response to pointer");
      await page.waitForTimeout(500);
      assert(
        moved.equals(await area.screenshot()),
        "Scene still rendering while idle",
      );
    }
    if (width === 1440 || width === 390) {
      for (let i = 0; i < 6; i++) {
        const option = l(".chapters button").nth(i);
        await option.click();
        await l(ready).waitFor();
        assert.equal(await option.getAttribute("aria-pressed"), "true");
        await overflow();
        if (i === 2) {
          await page.waitForTimeout(1100);
          await shot("odontoiatria");
          await click(".lens .primary");
          assert.equal(await l(".service").count(), 12);
          await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        }
      }
      await click(".story .back");
      await l(ready).waitFor();
    }
    await click(".find");
    const search = l(".search input").first();
    assert(await search.evaluate((e) => document.activeElement === e));
    await search.fill("dentista");
    assert.equal(await l(".service").count(), 12);
    await search.fill("zzzz");
    await l(".empty").waitFor();
    await click(".search button");
    assert.equal(await l(".service").count(), 18);
    await l(".gate").nth(1).click();
    assert.equal(await l(".service").count(), 6);
    await search.fill("apparecchio");
    assert.equal(await l(".service").count(), 1);
    await click(".service>button");
    await click(".service-detail button");
    await l("dialog").waitFor();
    await l("select").selectOption({ label: "Mattina" });
    const mail = decodeURIComponent(
      await l('dialog a[href^="mailto"]').getAttribute("href"),
    );
    assert(mail.includes("Mattina") && !mail.includes("Ortodonzia"));
    assert.equal(await l('dialog a[href^="tel:"]').count(), 2);
    await overflow();
    await shot("dialog");
    await click(".dialog-close");
    await l("dialog").waitFor({ state: "hidden" });
    await click(".service-toolbar .filters button:first-child");
    if (width <= 1050) {
      await page.getByRole("button", { name: "Apri menu" }).click();
      assert(await l("nav").isVisible());
    }
    await click('nav a[href="#kids"]');
    if (width <= 1050) assert(!(await l("nav").isVisible()));
    await l("#kids canvas[data-ready]").waitFor();
    await page.waitForFunction(() => {
      const title = document
        .querySelector("#kids .kicker")
        .getBoundingClientRect();
      const header = document.querySelector("header").getBoundingClientRect();
      return title.top >= header.bottom - 1 && title.bottom < innerHeight / 2;
    });
    await page.waitForTimeout(1100);
    assert(
      await l("#kids .kicker").evaluate(
        (el) =>
          el.getBoundingClientRect().top >=
          document.querySelector("header").getBoundingClientRect().bottom - 1,
      ),
      "Kids heading hidden under navigation",
    );
    await shot("kids");
    await click("#kids .link");
    assert.equal(
      await l(".service-toolbar + .count").innerText(),
      "1 prestazione",
    );
    await click(".service-toolbar .filters button:first-child");
    await l(".team-filters button").last().click();
    assert.equal(await l(".team-grid article").count(), 5);
    await l("#team input").fill("logopedista");
    assert.equal(await l(".team-grid article").count(), 1);
    await l("#team input").fill("");
    await click("#team .filters button:first-child");
    if (mobile) {
      await l(".mobile-dock button").tap();
      await l("dialog").waitFor();
      await page.keyboard.press("Escape");
      await l("dialog").waitFor({ state: "hidden" });
    }
    await click("footer .link");
    await page.waitForFunction(() => scrollY === 0);
    await page.waitForTimeout(250);
    assert.equal(await l("nav [aria-current]").count(), 0);
    await overflow();
    await page.evaluate(async () => {
      for (const i of document.images) {
        i.scrollIntoView({ behavior: "instant" });
        await i.decode();
      }
      scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(300);
    await shot("full", true);
    assert(
      requests.every((r) => new URL(r).origin === new URL(url).origin),
      "Unexpected remote request",
    );
    console.log("PASS", width, height, mode);
  } finally {
    await page.close();
  }
}
const browser = await chromium.launch({ executablePath });
try {
  for (const [w, h] of [
    [1440, 900],
    [1024, 768],
    [390, 844],
    [320, 568],
  ])
    await verify(browser, w, h);
  await verify(browser, 390, 844, "static");
  const direct = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await direct.goto(new URL("#kids", url).href, { waitUntil: "networkidle" });
  await direct.waitForFunction(
    () => {
      const kids = document.getElementById("kids");
      const header = document.querySelector("header");
      return (
        kids &&
        header &&
        Math.abs(kids.getBoundingClientRect().top - header.offsetHeight) < 2
      );
    },
    undefined,
    { timeout: 5000 },
  );
  await direct.close();
  console.log("PASS direct link #kids");
} finally {
  await browser.close();
}
const fallback = await chromium.launch({
  executablePath,
  args: ["--disable-webgl"],
});
try {
  await verify(fallback, 320, 568, "no-webgl");
} finally {
  await fallback.close();
}
assert.deepEqual(errors, []);
console.log("PASS no page or console errors");
