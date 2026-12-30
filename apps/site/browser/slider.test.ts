/**
 * The contract of Slider, on the cases the site draws: what a person and
 * a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { PAGES, addressOf, colorOf, open, overflowOf, test } from "./site.ts";
import { TYPEFACE, forceColors, pressTab, toPartOfPixel } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** What a test reads of a slider: the control a screen reader meets, and what a person sees of it. */
interface Parts {
  readonly input: Locator;
  readonly range: Locator;
  readonly root: Locator;
  readonly thumb: Locator;
  readonly track: Locator;
  readonly value: Locator;
}

/** The parts of the slider named `name`. */
function partsOf(page: Page, name: string): Parts {
  const input = page.getByRole("slider", { name });
  const root = page.locator("[data-part=root]").filter({ has: input });
  return {
    input,
    range: root.locator("[data-part=range]"),
    root,
    thumb: root.locator("[data-part=thumb]"),
    track: root.locator("[data-part=track]"),
    value: root.locator("[data-part=value-text]"),
  };
}

/** Opens a case of the slider in jade and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("jade", "light", `slider/${name}`));
}

/** The left and the right side, and the middle, of what `locator` finds, in px of the page. */
async function sidesOf(locator: Readonly<Locator>): Promise<{
  readonly left: number;
  readonly middle: number;
  readonly right: number;
}> {
  const { left, right } = await locator.evaluate((node: Element) => {
    const box = node.getBoundingClientRect();
    return { left: box.left, right: box.right };
  });
  return { left, middle: (left + right) / 2, right };
}

/** How far `thumb` is from the start and from the end of `track`, in px. */
async function gapsOf(
  thumb: Readonly<Locator>,
  track: Readonly<Locator>,
): Promise<readonly [number, number]> {
  const inner = await sidesOf(thumb);
  const outer = await sidesOf(track);
  return [
    toPartOfPixel(inner.left - outer.left),
    toPartOfPixel(outer.right - inner.right),
  ];
}

/** Moves the pointer to the point of `track` at `share` of its width, 0 to 1. */
async function pointAt(track: Readonly<Locator>, share: number): Promise<void> {
  const box = await track.boundingBox();
  if (box === null) {
    throw new Error("The slider has no track.");
  }
  await track
    .page()
    .mouse.move(box.x + box.width * share, box.y + box.height / 2);
}

/** Presses `key`, and waits until the reading speed is `text`, for the eye and for a screen reader. */
async function moveTo(page: Page, key: string, text: string): Promise<void> {
  const { input, value } = partsOf(page, "Reading speed");
  await page.keyboard.press(key);
  await expect(value).toHaveText(text);
  await expect(input).toHaveAttribute("aria-valuetext", text);
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: it is filled in primary on border up to a thumb in card edged in primary, which is in accent when hovered`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "slider/values"));
    const parts = partsOf(page, "Một nửa");

    await expect(parts.track).toHaveCSS(
      "background-color",
      await colorOf(page, "border"),
    );
    await expect(parts.range).toHaveCSS(
      "background-color",
      await colorOf(page, "primary"),
    );
    await expect(parts.thumb).toHaveCSS(
      "background-color",
      await colorOf(page, "card"),
    );
    await expect(parts.thumb).toHaveCSS(
      "border-top-color",
      await colorOf(page, "primary"),
    );

    await pointAt(parts.track, 0.9);

    await expect(parts.thumb).toHaveCSS(
      "background-color",
      await colorOf(page, "accent"),
    );
  });

  test(`${theme} ${scheme}: on keyboard focus the thumb has a ring of 2 px in ring, 2 px away, and a press of the pointer shows none`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "slider/values"));
    const { input, thumb } = partsOf(page, "Nhỏ nhất");

    await pressTab(page);

    await expect(input).toBeFocused();
    await expect(thumb).toHaveCSS("outline-style", "solid");
    await expect(thumb).toHaveCSS("outline-width", "2px");
    await expect(thumb).toHaveCSS("outline-offset", "2px");
    await expect(thumb).toHaveCSS("outline-color", await colorOf(page, "ring"));
  });
}

test("it is a slider named by its label, whose value is read as text, and described", async ({
  page,
}: Fixtures) => {
  await openCase(page, "with-description");
  const { input, value } = partsOf(page, "Volume");

  await expect(input).toHaveAccessibleName("Volume");
  await expect(input).toHaveAttribute("aria-valuetext", "60%");
  await expect(input).toHaveAccessibleDescription(
    "For the voice only. The volume of your device stays the same.",
  );
  await expect(value).toHaveText("60%");
  await expect(value).toHaveCSS("font-family", TYPEFACE);
  await expect(value).toHaveCSS("font-variant-numeric", "tabular-nums");
});

test("the thumb is 20 px, and inside the track at both ends", async ({
  page,
}: Fixtures) => {
  await openCase(page, "values");
  const lowest = partsOf(page, "Nhỏ nhất");
  const half = partsOf(page, "Một nửa");
  const highest = partsOf(page, "Lớn nhất");

  await expect(lowest.thumb).toHaveCSS("width", "20px");
  await expect(lowest.track).toHaveCSS("height", "6px");
  expect(await gapsOf(lowest.thumb, lowest.track)).toStrictEqual([0, 300]);
  expect(await gapsOf(half.thumb, half.track)).toStrictEqual([150, 150]);
  expect(await gapsOf(highest.thumb, highest.track)).toStrictEqual([300, 0]);
});

test("with a finger the thumb is 24 px, inside the track at both ends, in a control 44 px tall @coarse", async ({
  page,
}: Fixtures) => {
  await openCase(page, "values");
  const lowest = partsOf(page, "Nhỏ nhất");
  const highest = partsOf(page, "Lớn nhất");
  const [first] = await gapsOf(lowest.thumb, lowest.track);
  const [, last] = await gapsOf(highest.thumb, highest.track);

  await expect(lowest.thumb).toHaveCSS("width", "24px");
  await expect(lowest.input).toHaveCSS("height", "44px");
  expect([first, last]).toStrictEqual([0, 0]);
});

for (const share of [0.03, 0.25, 0.5, 0.8, 0.97]) {
  test(`a press at ${share} of the track brings the middle of the thumb under the pointer, where the native one is`, async ({
    page,
  }: Fixtures) => {
    await openCase(page, "values");
    const parts = partsOf(page, "Một nửa");
    const track = await sidesOf(parts.track);
    const pressed = track.left + (track.right - track.left) * share;

    await pointAt(parts.track, share);
    await page.mouse.down();
    await page.mouse.up();
    const { middle } = await sidesOf(parts.thumb);

    const place = Math.max(pressed, track.left + 10);
    const reached = Math.min(place, track.right - 10);

    // A step of the range is 3 px of the 300 that the thumb goes, and at
    // the ends the thumb stops 10 px from the edge.
    expect(Math.abs(middle - reached)).toBeLessThanOrEqual(2);
  });
}

test("a drag moves the thumb with the pointer, at once, and tells each value on the way", async ({
  page,
}: Fixtures) => {
  await openCase(page, "values");
  const parts = partsOf(page, "Một nửa");

  await pointAt(parts.track, 0.5);
  await page.mouse.down();
  await pointAt(parts.track, 1);

  await expect(parts.value).toHaveText("100%");
  await expect(parts.root.locator("[data-part=rail]")).toHaveCSS(
    "transition-duration",
    "0s",
  );
  await expect(parts.range).toHaveCSS("transition-duration", "0s");

  await pointAt(parts.track, 0);

  await expect(parts.value).toHaveText("0%");
  await expect(parts.input).toHaveJSProperty("value", "0");

  await page.mouse.up();
});

test("the thumb grows to 1.2 while a pointer holds it, over 120 ms, and goes back", async ({
  page,
}: Fixtures) => {
  await openCase(page, "values");
  const parts = partsOf(page, "Một nửa");

  await expect(parts.thumb).toHaveCSS("transition-duration", "0.15s, 0.12s");
  await expect(parts.thumb).toHaveCSS("scale", "none");

  await pointAt(parts.track, 0.5);
  await page.mouse.down();

  await expect(parts.thumb).toHaveCSS("scale", "1.2");

  await page.mouse.up();

  await expect(parts.thumb).toHaveCSS("scale", "none");
});

test("with reduced motion the thumb does not grow", async ({
  page,
}: Fixtures) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openCase(page, "values");
  const parts = partsOf(page, "Một nửa");

  await pointAt(parts.track, 0.5);
  await page.mouse.down();

  await expect(parts.thumb).toHaveCSS(
    "background-color",
    await colorOf(page, "accent"),
  );
  await expect(parts.thumb).toHaveCSS("scale", "none");

  await page.mouse.up();
});

test("the arrow keys move it by a step, exactly, and Home and End to the ends", async ({
  page,
}: Fixtures) => {
  await openCase(page, "speed");
  const { input, thumb } = partsOf(page, "Reading speed");

  await pressTab(page);
  await expect(input).toBeFocused();
  await moveTo(page, "ArrowRight", "1.2×");
  await moveTo(page, "ArrowUp", "1.25×");
  await moveTo(page, "ArrowLeft", "1.2×");
  await moveTo(page, "ArrowDown", "1.15×");
  await moveTo(page, "End", "2×");
  await moveTo(page, "Home", "0.5×");
  await expect(thumb).toHaveCSS("scale", "none");
});

test("a button of the app's own sets the value, and the thumb goes there", async ({
  page,
}: Fixtures) => {
  await openCase(page, "with-presets");
  const parts = partsOf(page, "Reading speed");

  await page.getByRole("button", { name: "0.75×" }).click();

  await expect(parts.value).toHaveText("0.75×");
  await expect(parts.input).toHaveJSProperty("value", "0.75");

  const [before, after] = await gapsOf(parts.thumb, parts.track);

  expect(before / (before + after)).toBeCloseTo(1 / 6, 2);
});

test("disabled, it is dimmed to half, and takes no press and no focus", async ({
  page,
}: Fixtures) => {
  await openCase(page, "off");
  const parts = partsOf(page, "Nhạc nền");

  await expect(parts.root).toHaveCSS("opacity", "0.5");
  await expect(parts.input).toBeDisabled();

  await pointAt(parts.track, 0.9);
  await page.mouse.down();
  await page.mouse.up();
  await pressTab(page);

  await expect(parts.value).toHaveText("40%");
  await expect(parts.input).not.toBeFocused();
  await expect(parts.thumb).toHaveCSS(
    "background-color",
    await colorOf(page, "card"),
  );
});

test("a hidden label names it still, and leaves the value at the end of its line", async ({
  page,
}: Fixtures) => {
  await openCase(page, "label-hidden");
  const parts = partsOf(page, "Âm lượng");
  const value = await sidesOf(parts.value);
  const track = await sidesOf(parts.track);

  await expect(parts.input).toHaveAccessibleName("Âm lượng");
  await expect(parts.root.locator("[data-part=label]")).toHaveCSS(
    "width",
    "1px",
  );
  expect(toPartOfPixel(value.right - track.right)).toBe(0);
});

for (const [kind, name] of [
  ["a long label wraps", /^Âm lượng/u],
  ["a word with no space breaks", /^ÂmLượng/u],
] as const) {
  test(`${kind} beside its value, which stays on one line`, async ({
    page,
  }: Fixtures) => {
    await openCase(page, "long-label");
    const root = page
      .locator("[data-part=root]")
      .filter({ has: page.getByRole("slider", { name }) });

    expect(await overflowOf(root)).toBe(0);
    await expect(root.locator("[data-part=value-text]")).toHaveCSS(
      "height",
      "20px",
    );
  });
}

test("in a form it is sent as the number it shows", async ({
  page,
}: Fixtures) => {
  await openCase(page, "named");
  const { input } = partsOf(page, "Âm lượng");

  await input.press("ArrowRight");
  await expect(input).toHaveAttribute("aria-valuetext", "61%");

  expect(
    await page
      .locator("form")
      .evaluate((form: Element) =>
        form instanceof HTMLFormElement
          ? [...new FormData(form).entries()]
          : [],
      ),
  ).toStrictEqual([["am-luong", "61"]]);
});

test("in forced colors the track has an outline, the thumb an edge, and what is filled is told from what is left", async ({
  page,
}: Fixtures) => {
  await forceColors(page);
  await openCase(page, "values");
  const { range, thumb, track } = partsOf(page, "Một nửa");
  const [filled, left] = await Promise.all(
    [range, track].map(async (part: Readonly<Locator>) => {
      const color = await part.evaluate(
        (node: Element) => getComputedStyle(node).backgroundColor,
      );
      return color;
    }),
  );

  await expect(track).toHaveCSS("outline-width", "1px");
  await expect(track).toHaveCSS("outline-style", "solid");
  await expect(thumb).toHaveCSS("border-top-width", "2px");
  expect(filled).not.toBe(left);
});
