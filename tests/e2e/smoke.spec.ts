import { expect, test, type Page } from "@playwright/test";

const LOCALES = ["ar", "en"] as const;
const PAGES = [
  "",
  "/about",
  "/services",
  "/services/laser",
  "/services/plastic-surgery",
  "/offers",
  "/technology",
  "/doctors",
  "/partners",
  "/branches",
  "/branches/mashaya",
  "/booking",
  "/faq",
  "/privacy",
  "/terms",
];

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

/** Force lazy images to load, then report any that failed. */
async function brokenImages(page: Page) {
  await page.evaluate(() => document.querySelectorAll("img").forEach((i) => (i.loading = "eager")));
  await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete), null, { timeout: 15_000 });
  return page.evaluate(() =>
    Array.from(document.images)
      .filter((i) => i.naturalWidth === 0)
      .map((i) => i.currentSrc || i.src),
  );
}

const overflowX = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const locale of LOCALES) {
  test.describe(`${locale} pages`, () => {
    for (const path of PAGES) {
      test(`${locale}${path || "/"} renders cleanly`, async ({ page }) => {
        const errors = trackErrors(page);
        const res = await page.goto(`/${locale}${path}`);
        expect(res?.status()).toBe(200);
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator("html")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
        await expect(page.locator("h1")).toHaveCount(1);
        expect(await overflowX(page)).toBeLessThanOrEqual(0);
        expect(await brokenImages(page)).toEqual([]);
        expect(errors).toEqual([]);
      });
    }
  });
}

test("root redirects to Arabic", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/ar$/);
});

test("unknown routes return 404 in both locales", async ({ page }) => {
  for (const locale of LOCALES) {
    const res = await page.goto(`/${locale}/does-not-exist`);
    expect(res?.status()).toBe(404);
    const unknownDoctor = await page.goto(`/${locale}/doctors/unknown`);
    expect(unknownDoctor?.status()).toBe(404);
  }
});

test("skip link is the first focusable element", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard test");
  await page.goto("/en");
  await page.keyboard.press("Tab");
  const focused = page.locator(":focus");
  await expect(focused).toHaveAttribute("href", "#main");
});

test("locale switch keeps the current route and query", async ({ page }) => {
  await page.goto("/en/offers?specialty=laser");
  await page.getByRole("link", { name: "Switch to Arabic" }).locator("visible=true").first().click();
  await expect(page).toHaveURL(/\/ar\/offers\?specialty=laser/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("offers explorer shows 17 groups / 74 rows and filters", async ({ page }) => {
  await page.goto("/en/offers");
  const count = page.getByTestId("offers-count");
  await expect(count).toHaveText("17 groups · 74 rows");
  await expect(page.getByText("Not listed").locator("visible=true").first()).toBeVisible();

  await page.getByLabel("Price type").selectOption("package");
  await expect(count).not.toHaveText("17 groups · 74 rows");
  await expect(page.getByText("Package total, not a per-session price").locator("visible=true").first()).toBeVisible();

  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(count).toHaveText("17 groups · 74 rows");

  await page.getByLabel("Price type").selectOption("starting");
  await expect(page.getByText(/^From EGP/).locator("visible=true").first()).toBeVisible();

  await page.getByRole("button", { name: "Reset filters" }).click();
  await page.getByLabel("Search prices").fill("zzzz-no-match");
  await expect(page.getByText("No prices match the current filters.")).toBeVisible();
});

test("Arabic search ignores diacritics", async ({ page }) => {
  await page.goto("/ar/offers");
  await page.getByRole("searchbox").fill("فيلر");
  await expect(page.getByTestId("offers-count")).not.toContainText("17");
});

test("partners filter and marquee pause", async ({ page }) => {
  await page.goto("/en/partners");
  await page.getByRole("button", { name: "12th anniversary" }).click();
  await expect(page.getByTestId("partners-count")).toHaveText("7 partners");
  const pause = page.getByRole("button", { name: "Pause motion" }).first();
  await pause.click();
  await expect(page.getByRole("button", { name: "Play motion" }).first()).toBeVisible();
});

test("booking: validation then WhatsApp/call hand-off (no data stored)", async ({ page }) => {
  await page.goto("/en/booking");
  await page.getByTestId("booking-submit").click();
  await expect(page.getByTestId("booking-errors")).toContainText("Choose a branch.");

  await page.getByRole("radio").first().check();
  await page.getByTestId("booking-submit").click();
  const ready = page.getByTestId("booking-ready");
  await expect(ready).toBeVisible();
  await expect(page.getByTestId("booking-call")).toHaveAttribute("href", /^tel:/);
  const wa = page.getByTestId("booking-whatsapp");
  await expect(wa).toHaveAttribute("href", /^https:\/\/wa\.me\/\d+\?text=/);
  expect(page.url()).not.toContain("?");
});

test("mobile menu opens and closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/ar");
  await page.getByRole("button", { name: "القائمة" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("content is visible without animations", async ({ page }) => {
    await page.goto("/en");
    const hidden = await page.evaluate(
      () => Array.from(document.querySelectorAll("[data-reveal]")).filter((e) => getComputedStyle(e).opacity === "0").length,
    );
    expect(hidden).toBe(0);
  });
});
