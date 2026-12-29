/**
 * The contract of ProgressBar, on the cases the site draws: what a
 * person and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, forceColors } from "./engines.ts";
import { PAGES, addressOf, colorOf, open, test } from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The bar that the eye sees, which holds what a screen reader meets: the progress named `name`. */
function barOf(page: Page, name: string): Locator {
  return page.getByRole("progressbar", { name }).locator("xpath=..");
}

/** How much of a bar is filled, in percent, as the browser places its fill. */
async function filledOf(bar: Readonly<Locator>): Promise<number> {
  const filled = await bar.evaluate((node: Element) => {
    const whole = node.getBoundingClientRect();
    const done = node.firstElementChild?.getBoundingClientRect();
    return (((done?.right ?? 0) - whole.left) / whole.width) * 100;
  });
  return filled;
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: what is done is in primary, or in muted-foreground when it is held, on border`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "progress-bar/on-a-card"));
    const active = barOf(page, "Đang tải lên");
    const held = barOf(page, "Đang chờ nối lại");

    await expect(active).toHaveCSS(
      "background-color",
      await colorOf(page, "border"),
    );
    await expect(active.locator("[data-part=range]")).toHaveCSS(
      "background-color",
      await colorOf(page, "primary"),
    );
    await expect(held.locator("[data-part=range]")).toHaveCSS(
      "background-color",
      await colorOf(page, "muted-foreground"),
    );
  });
}

for (const [name, value] of [
  ["Chưa bắt đầu", 0],
  ["Mới bắt đầu", 1],
  ["Được một nửa", 50],
  ["Gần xong", 99],
  ["Đã xong", 100],
] as const) {
  test(`at ${value} it is filled to ${value}%, 6 px tall and as wide as what holds it, and so is what a screen reader meets`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "progress-bar/values"));
    const bar = barOf(page, name);
    const progress = page.getByRole("progressbar", { name });

    await expect(bar).toHaveCSS("height", "6px");
    await expect(bar).toHaveCSS("width", "320px");
    await expect(bar).toHaveCSS("overflow-x", "hidden");
    expect(await filledOf(bar)).toBeCloseTo(value, 0);
    await expect(progress).toHaveJSProperty("value", value);
    expect(await progress.boundingBox()).toStrictEqual(await bar.boundingBox());
    await expect(progress).toHaveCSS("opacity", "0");
  });
}

test("a new value moves the fill over 200 ms, by its place alone", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "progress-bar/changing"));
  const bar = barOf(page, "Nhập ghi chú");
  const fill = bar.locator("[data-part=range]");

  await expect(fill).toHaveCSS(
    "transition-property",
    "translate, background-color",
  );
  await expect(fill).toHaveCSS("transition-duration", "0.2s, 0.15s");

  await page.getByRole("button", { name: "Nhập tiếp" }).click();

  await expect(
    page.getByRole("progressbar", { name: "Nhập ghi chú" }),
  ).toHaveJSProperty("value", 80);
  await expect
    .poll(async () => {
      const filled = await filledOf(bar);
      return Math.round(filled);
    })
    .toBe(80);
});

test("with reduced motion it changes at once", async ({ page }: Fixtures) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, addressOf("jade", "light", "progress-bar/changing"));

  await expect(
    barOf(page, "Nhập ghi chú").locator("[data-part=range]"),
  ).toHaveCSS("transition-duration", NO_TIME);
});

test("in forced colors it has an outline, and what is done is told from what is left", async ({
  page,
}: Fixtures) => {
  await forceColors(page);
  await open(page, addressOf("jade", "light", "progress-bar/on-a-card"));
  const bar = barOf(page, "Đang tải lên");
  const [whole, done] = await bar.evaluate((node: Element) =>
    [node, node.firstElementChild ?? node].map(
      (part: Element) => getComputedStyle(part).backgroundColor,
    ),
  );

  await expect(bar).toHaveCSS("outline-style", "solid");
  await expect(bar).toHaveCSS("outline-width", "1px");
  expect(done).not.toBe(whole);
  expect(done).toBe(
    await page
      .locator("body")
      .evaluate((node: Element) => getComputedStyle(node).color),
  );
});
