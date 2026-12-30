/**
 * The contract of Accordion, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, pressTab, toPartOfPixel } from "./engines.ts";
import {
  PAGES,
  addressOf,
  colorOf,
  open,
  overflowOf,
  standsStill,
  test,
} from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The row whose name starts with `title`. */
function rowOf(page: Page, title: string): Locator {
  return page.getByRole("button", { name: new RegExp(`^${title}`, "u") });
}

/** The item of that row, with what it opens. */
function itemOf(page: Page, title: string): Locator {
  return page.locator("[data-part=item]").filter({ has: rowOf(page, title) });
}

/** What the row opens, whether it is open or not. */
function contentOf(page: Page, title: string): Locator {
  return itemOf(page, title).locator("[data-part=item-content]");
}

/** Opens a case of the accordion in jade and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("jade", "light", `accordion/${name}`));
}

/** The height of what `locator` finds, in px. */
async function heightOf(locator: Readonly<Locator>): Promise<number> {
  const height = await locator.evaluate(
    (node: Element) => node.getBoundingClientRect().height,
  );
  return height;
}

/** Waits until `content` is closed: hidden, and with no room of its own. */
async function hasClosed(content: Readonly<Locator>): Promise<void> {
  await expect(content).toHaveAttribute("hidden");
  await expect(content).toHaveCSS("height", "0px");
}

/** Stops every animation of the page at its start, for a test that moves it on itself. */
async function holdAnimations(page: Page): Promise<void> {
  await page.addStyleTag({
    content: "* { animation-play-state: paused !important; }",
  });
}

/** What a test reads of the animation that `content` runs. */
interface Animated {
  readonly duration: unknown;
  /** The height of the content at the start, half way and just before the end, in px. */
  readonly heights: readonly number[];
  readonly name: string;
}

/** Waits until `content` runs an animation, held at its start, reads it, and lets it end. */
async function animatedOf(content: Readonly<Locator>): Promise<Animated> {
  await expect(content).toHaveCSS("animation-name", /^gom-accordion-/u);
  await expect
    .poll(async () => {
      const height = await content.evaluate((node: Element) =>
        getComputedStyle(node).getPropertyValue("--height"),
      );
      return height;
    })
    .not.toBe("0px");
  const read = await content.evaluate((node: Element) => {
    const [animation] = node.getAnimations();
    const heights = [0, 100, 199].map((time: number) => {
      if (animation !== undefined) {
        animation.currentTime = time;
      }
      return node.getBoundingClientRect().height;
    });
    const name = getComputedStyle(node).animationName;
    const duration = animation?.effect?.getTiming().duration;
    animation?.finish();
    return { duration, heights, name };
  });
  return read;
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: plain, it has lines in border alone, and a hovered row is underlined`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "accordion/plain"));
    const row = rowOf(page, "Mã hóa");
    const root = page.locator("[data-part=root]").first();

    await expect(root).toHaveCSS("border-top-width", "1px");
    await expect(root).toHaveCSS(
      "border-top-color",
      await colorOf(page, "border"),
    );
    await expect(root).toHaveCSS("border-left-width", "0px");
    await expect(row).toHaveCSS("text-decoration-line", "none");

    await row.hover();

    await expect(row).toHaveCSS("text-decoration-line", "underline");
  });

  test(`${theme} ${scheme}: in a card it is on card with a corner of 16 px, and a hovered row is in accent`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "accordion/card"));
    const row = rowOf(page, "Mã hóa");
    const root = page.locator("[data-part=root]").first();

    await expect(root).toHaveCSS(
      "background-color",
      await colorOf(page, "card"),
    );
    await expect(root).toHaveCSS("border-top-left-radius", "16px");

    await row.hover();

    await expect(row).toHaveCSS(
      "background-color",
      await colorOf(page, "accent"),
    );
  });

  for (const [name, offset] of [
    ["plain", "2px"],
    ["card", "-2px"],
  ] as const) {
    test(`${theme} ${scheme}: ${name}, a row on keyboard focus has a ring of 2 px in ring, ${offset} from its edge`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, `accordion/${name}`));
      const row = rowOf(page, "Mã hóa");
      await pressTab(page);

      await expect(row).toBeFocused();
      await expect(row).toHaveCSS("outline-style", "solid");
      await expect(row).toHaveCSS("outline-width", "2px");
      await expect(row).toHaveCSS("outline-offset", offset);
      await expect(row).toHaveCSS("outline-color", await colorOf(page, "ring"));
    });
  }
}

test("each row is a button in a heading, 44 px tall, that says whether it is open, and names what it opens", async ({
  page,
}: Fixtures) => {
  await openCase(page, "plain");
  const headings = page
    .locator("[data-part=root]")
    .first()
    .getByRole("heading", { level: 2 });

  await expect(headings).toHaveCount(3);
  await expect(rowOf(page, "Mã hóa")).toHaveAttribute("aria-expanded", "false");
  await expect(rowOf(page, "Thời hạn")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(rowOf(page, "Thời hạn")).toHaveAccessibleName(
    "Thời hạn Còn 7 ngày",
  );
  await expect(page.getByRole("region", { name: /^Thời hạn/u })).toBeVisible();
  expect(await heightOf(rowOf(page, "Mã hóa"))).toBe(44);
});

test("the arrow of an open item is turned, and that of a closed one is not", async ({
  page,
}: Fixtures) => {
  await openCase(page, "plain");
  const arrow = "[data-part=item-indicator]";

  await expect(itemOf(page, "Thời hạn").locator(arrow)).toHaveCSS(
    "rotate",
    "180deg",
  );
  await expect(itemOf(page, "Mã hóa").locator(arrow)).toHaveCSS(
    "rotate",
    "none",
  );
  await expect(itemOf(page, "Mã hóa").locator(arrow)).toHaveCSS(
    "transition-duration",
    "0.15s",
  );
});

test("an item opens to the height of its content over 200 ms, and closes from it, through heights between", async ({
  page,
}: Fixtures) => {
  await openCase(page, "plain");
  await holdAnimations(page);
  const row = rowOf(page, "Mã hóa");
  const content = contentOf(page, "Mã hóa");
  await hasClosed(content);

  await row.click();
  const opening = await animatedOf(content);
  await standsStill(content);
  const whole = await heightOf(content);
  const [shut = Number.NaN, half = Number.NaN] = opening.heights;

  // One line of 20 px, and 16 px under it.
  expect(whole).toBe(36);
  expect([opening.name, opening.duration]).toStrictEqual([
    "gom-accordion-in",
    200,
  ]);
  expect(shut).toBe(0);
  // It eases out, so half of the time is more than half of the way.
  expect(half).toBeGreaterThan(whole / 2);
  expect(half).toBeLessThan(whole);

  await row.click();
  const closing = await animatedOf(content);
  const [full = Number.NaN, less = Number.NaN] = closing.heights;

  expect([closing.name, closing.duration]).toStrictEqual([
    "gom-accordion-out",
    200,
  ]);
  expect(toPartOfPixel(full)).toBe(whole);
  expect(less).toBeGreaterThan(0);
  expect(less).toBeLessThan(whole / 2);
  await hasClosed(content);
});

test("nothing that is closed, or open from the start, animates as the page loads", async ({
  page,
}: Fixtures) => {
  await openCase(page, "plain");

  await expect(contentOf(page, "Mã hóa")).toHaveCSS("animation-name", "none");
  await expect(contentOf(page, "Thời hạn")).toHaveCSS("animation-name", "none");
});

test("with reduced motion an item opens and closes at once", async ({
  page,
}: Fixtures) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openCase(page, "plain");
  const row = rowOf(page, "Mã hóa");
  const content = contentOf(page, "Mã hóa");

  await expect(content).toHaveCSS("animation-duration", NO_TIME);

  await row.click();

  await expect(content).not.toHaveAttribute("hidden");
  await expect(content).toHaveCSS("height", "36px");

  await row.click();
  await hasClosed(content);
});

test("at rest what is open is not cut, so that the ring of a field in it is whole", async ({
  page,
}: Fixtures) => {
  await openCase(page, "plain");

  await expect(contentOf(page, "Thời hạn")).toHaveCSS("overflow-y", "visible");

  await rowOf(page, "Mã hóa").click();
  await standsStill(contentOf(page, "Mã hóa"));

  await expect(contentOf(page, "Mã hóa")).toHaveCSS("overflow-y", "visible");
});

test("with single, opening an item closes the open one, which can be closed too", async ({
  page,
}: Fixtures) => {
  await openCase(page, "card-single");

  await rowOf(page, "Mã hóa").click();

  await expect(rowOf(page, "Mã hóa")).toHaveAttribute("aria-expanded", "true");
  await expect(rowOf(page, "Thời hạn")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await hasClosed(contentOf(page, "Thời hạn"));

  await rowOf(page, "Mã hóa").click();

  await expect(rowOf(page, "Mã hóa")).toHaveAttribute("aria-expanded", "false");
  await hasClosed(contentOf(page, "Mã hóa"));
});

test("the keyboard opens a row, goes from row to row, and passes by what is closed", async ({
  page,
}: Fixtures) => {
  await openCase(page, "plain");
  await pressTab(page);
  await expect(rowOf(page, "Mã hóa")).toBeFocused();

  await page.keyboard.press("ArrowDown");
  await expect(rowOf(page, "Thời hạn")).toBeFocused();

  await pressTab(page);
  await expect(page.getByRole("textbox", { name: "Số ngày" })).toBeFocused();

  await rowOf(page, "Thời hạn").press("Enter");
  await hasClosed(contentOf(page, "Thời hạn"));
  await pressTab(page);
  await expect(rowOf(page, "Thiết bị")).toBeFocused();

  await page.keyboard.press("Home");
  await expect(rowOf(page, "Mã hóa")).toBeFocused();

  await page.keyboard.press("Space");
  await expect(rowOf(page, "Mã hóa")).toHaveAttribute("aria-expanded", "true");
});

test("a link to what is in a closed item opens it, in a browser that finds what is hidden", async ({
  page,
}: Fixtures) => {
  await openCase(page, "plain");
  const content = contentOf(page, "Thiết bị");
  await hasClosed(content);
  const finds = await page.evaluate(() => "onbeforematch" in document.body);

  await content.evaluate((node: Element) => {
    node.firstElementChild?.setAttribute("id", "trong-muc-dong");
    location.hash = "trong-muc-dong";
  });

  await expect(rowOf(page, "Thiết bị")).toHaveAttribute(
    "aria-expanded",
    String(finds),
  );
});

test("a detail too long for its row is cut on its line", async ({
  page,
}: Fixtures) => {
  await openCase(page, "card");
  const detail = itemOf(page, "Thiết bị").locator("[data-part=detail]");

  await expect(detail).toHaveCSS("text-overflow", "ellipsis");
  expect(await overflowOf(detail)).toBeGreaterThan(0);
  expect(await heightOf(rowOf(page, "Thiết bị"))).toBe(44);
});

for (const [kind, title] of [
  ["a long title wraps", "Vì sao"],
  ["a word with no space breaks", "TựĐộng"],
] as const) {
  test(`${kind}, and the arrow keeps its size`, async ({ page }: Fixtures) => {
    await openCase(page, "long-title");
    const arrow = itemOf(page, title).locator("[data-part=item-indicator]");

    expect(await overflowOf(page.locator("[data-part=root]").first())).toBe(0);
    expect(await heightOf(rowOf(page, title))).toBeGreaterThan(44);
    await expect(arrow).toHaveCSS("width", "16px");
  });
}
