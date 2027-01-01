/**
 * The contract of ToggleButton, on the cases the site draws: what a
 * person and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  colorOf,
  drawnInBody,
  open,
  standsStill,
  test,
  tintOf,
  violationsOf,
} from "./site.ts";
import { forceColors, pressTab, systemColorOf } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Each size with an icon alone: its case, the name of its button, its side and its corner. */
const SQUARES = [
  ["toggle-button/xs", "Nghiêng, cỡ nhỏ nhất", 28, "8px"],
  ["toggle-button/sm", "Nghiêng, cỡ nhỏ", 32, "10px"],
  ["toggle-button/on", "Chữ nghiêng đang bật", 40, "12px"],
] as const;

/** Each size with a word: its case, the name of its button, its height, its corner and the size of its text. */
const WORDED = [
  ["toggle-button/word-xs", "Dòng, cỡ nhỏ nhất", 28, "8px", "12px"],
  ["toggle-button/word-sm", "Dòng, cỡ nhỏ", 32, "10px", "14px"],
  ["toggle-button/word-on", "Đánh số dòng", 40, "12px", "14px"],
] as const;

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** The width and the height of what `locator` finds, in px. */
async function sidesOf(
  locator: Readonly<Locator>,
): Promise<readonly [number, number]> {
  const sides = await locator.evaluate((node: Element) => {
    const { height, width } = node.getBoundingClientRect();
    return [width, height] as const;
  });
  return sides;
}

/** The box of what `locator` finds, each side in px from the screen's corner. */
async function boxOf(locator: Readonly<Locator>): Promise<{
  readonly bottom: number;
  readonly left: number;
  readonly right: number;
  readonly top: number;
}> {
  const box = await locator.evaluate((node: Element) => {
    const { bottom, left, right, top } = node.getBoundingClientRect();
    return { bottom, left, right, top };
  });
  return box;
}

/**
 * The tooltip that shows the button's name. It is hidden from a screen
 * reader, which has read the name, so it is found as the page has it.
 */
function tooltipOf(page: Page): Locator {
  return page.locator("[role='tooltip']");
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("off, is a button that says so, with no fill, and its icon in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "toggle-button/off"));
      const button = page.getByRole("button", { name: "Chữ nghiêng" });

      await expect(button).toHaveAttribute("type", "button");
      await expect(button).toHaveAttribute("aria-pressed", "false");
      await expect(button).toHaveCSS("background-color", TRANSPARENT);
      await expect(button).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
    });

    test("on, says so, with primary at 10% under it and its icon in primary", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "toggle-button/on"));
      const button = page.getByRole("button", { name: "Chữ nghiêng đang bật" });

      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(button).toHaveCSS(
        "background-color",
        await tintOf(page, "primary", 10),
      );
      await expect(button).toHaveCSS("color", await colorOf(page, "primary"));
    });

    test("hovered, one that is off takes the fill of accent, with foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "toggle-button/off"));
      const button = page.getByRole("button", { name: "Chữ nghiêng" });

      await button.hover();

      await expect(button).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await expect(button).toHaveCSS(
        "color",
        await colorOf(page, "accent-foreground"),
      );
    });

    test("hovered, one that is on stays as it is", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "toggle-button/on"));
      const button = page.getByRole("button", { name: "Chữ nghiêng đang bật" });

      await button.hover();

      await expect(button).toHaveCSS(
        "background-color",
        await tintOf(page, "primary", 10),
      );
      await expect(button).toHaveCSS("color", await colorOf(page, "primary"));
    });

    test("Tab moves focus to it, shows the ring 2 px wide and 2 px away, and its name in a tooltip", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "toggle-button/on"));
      const button = page.getByRole("button", { name: "Chữ nghiêng đang bật" });

      await pressTab(page);
      const tooltip = tooltipOf(page);
      await standsStill(tooltip);

      await expect(button).toBeFocused();
      await expect(button).toHaveCSS("outline-style", "solid");
      await expect(button).toHaveCSS("outline-width", "2px");
      await expect(button).toHaveCSS("outline-offset", "2px");
      await expect(button).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
      await expect(tooltip).toHaveText("Chữ nghiêng đang bật");
      expect(await violationsOf(page)).toStrictEqual([]);
    });

    test("with its word, on, shows the word in primary on the tint, which axe reads", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "toggle-button/with-icon"));
      const button = page.getByRole("button", { name: "In nghiêng" });

      await expect(button).toHaveText("In nghiêng");
      await expect(button).toHaveCSS("color", await colorOf(page, "primary"));
      expect(await violationsOf(page)).toStrictEqual([]);
    });
  });
}

test.describe("in each size", () => {
  for (const [address, name, side, corner] of SQUARES) {
    test(`${address} is a square of ${side} px, with a corner of ${corner}`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const button = page.getByRole("button", { name });

      expect(await sidesOf(button)).toStrictEqual([side, side]);
      await expect(button).toHaveCSS("border-top-left-radius", corner);
    });

    test(`${address} is a square of 44 px under a finger @coarse`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));

      expect(await sidesOf(page.getByRole("button", { name }))).toStrictEqual([
        44, 44,
      ]);
    });
  }

  for (const [address, name, height, corner, text] of WORDED) {
    test(`${address} is ${height} px tall, with a corner of ${corner} and text of ${text} at weight 500`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const button = page.getByRole("button", { name });
      const [width, tall] = await sidesOf(button);

      expect(tall).toBe(height);
      expect(width).toBeGreaterThan(height);
      await expect(button).toHaveCSS("border-top-left-radius", corner);
      await expect(button).toHaveCSS("font-size", text);
      await expect(button).toHaveCSS("font-weight", "500");
    });

    test(`${address} is 44 px tall under a finger @coarse`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const [width, tall] = await sidesOf(page.getByRole("button", { name }));

      expect(tall).toBe(44);
      expect(width).toBeGreaterThanOrEqual(44);
    });
  }

  test("its icon alone is in the middle of the square", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/on"));
    const button = page.getByRole("button", { name: "Chữ nghiêng đang bật" });
    const square = await boxOf(button);
    const icon = await boxOf(button.locator("svg"));

    expect(icon.left - square.left).toBeCloseTo(square.right - icon.right, 1);
    expect(icon.top - square.top).toBeCloseTo(square.bottom - icon.bottom, 1);
  });

  test("its icon stands 8 px before its word", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/with-icon"));
    const button = page.getByRole("button", { name: "In nghiêng" });

    await expect(button).toHaveCSS("column-gap", "8px");
    await expect(button).toHaveCSS("padding-left", "16px");
  });

  test("a square does not shrink in a row too narrow for it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/formats"));
    const button = page.getByRole("button", { name: "Italic" });
    await button.evaluate((node: Element) => {
      node.parentElement?.setAttribute("style", "width: 40px");
    });

    expect(await sidesOf(button)).toStrictEqual([32, 32]);
  });

  test("a label too long for its line wraps, centered, and the button grows", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/long-label"));
    const button = page.getByRole("button", {
      name: "Ấn để hiện số của từng dòng trong ghi chú",
    });
    const [width, height] = await sidesOf(button);

    expect(width).toBeLessThanOrEqual(160);
    expect(height).toBeGreaterThan(40 + 20);
    await expect(button).toHaveCSS("text-align", "center");
  });
});

test.describe("a press", () => {
  test("turns it on, and a second one off: the app holds which", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/formats"));
    const button = page.getByRole("button", { name: "Italic" });

    await expect(button).toHaveAttribute("aria-pressed", "false");

    await button.click();

    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: "Bold" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await button.click();

    await expect(button).toHaveAttribute("aria-pressed", "false");
  });

  test("by Space and by Enter does the same, and the focus stays on the button", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/formats"));
    const button = page.getByRole("button", { name: "Bold" });
    await pressTab(page);

    await page.keyboard.press("Space");

    await expect(button).toHaveAttribute("aria-pressed", "false");

    await page.keyboard.press("Enter");

    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeFocused();
  });

  test("makes it give, to a scale of 0.97", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/on"));
    const button = page.getByRole("button", { name: "Chữ nghiêng đang bật" });

    await button.hover();
    await page.mouse.down();

    await expect(button).toHaveCSS("scale", "0.97");

    await page.mouse.up();

    await expect(button).toHaveCSS("scale", "none");
  });

  test("moves nothing with reduced motion", async ({ page }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, addressOf("jade", "light", "toggle-button/on"));
    const button = page.getByRole("button", { name: "Chữ nghiêng đang bật" });

    await button.hover();
    await page.mouse.down();

    await expect(button).toHaveCSS("scale", "none");

    await page.mouse.up();
  });
});

test.describe("its name", () => {
  test("is read once: with its icon alone the button is named by its label, and the tooltip is for the eye alone", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/off"));
    const button = page.getByRole("button", { name: "Chữ nghiêng" });
    await pressTab(page);
    await standsStill(tooltipOf(page));

    await expect(button).toHaveAccessibleName("Chữ nghiêng");
    await expect(button).toHaveAccessibleDescription("");
    await expect(tooltipOf(page)).toHaveAttribute("aria-hidden", "true");
    await expect(page.getByRole("tooltip")).toHaveCount(0);
  });

  test("shows no tooltip where the button shows its word", async ({
    page,
  }: Fixtures) => {
    await page.clock.install();
    await open(page, addressOf("jade", "light", "toggle-button/word-on"));
    const atRest = await drawnInBody(page).count();

    await pressTab(page);
    await page.clock.runFor(2000);

    await expect(
      page.getByRole("button", { name: "Đánh số dòng" }),
    ).toBeFocused();
    await expect(drawnInBody(page)).toHaveCount(atRest);
  });

  test("Escape hides it, and the focus stays on the button", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/off"));
    const atRest = await drawnInBody(page).count();
    await pressTab(page);
    await standsStill(tooltipOf(page));

    await page.keyboard.press("Escape");

    await expect(drawnInBody(page)).toHaveCount(atRest);
    await expect(
      page.getByRole("button", { name: "Chữ nghiêng" }),
    ).toBeFocused();
  });

  test("has stacked accents whole", async ({ page }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "toggle-button/stacked-accents"),
    );
    await pressTab(page);
    const tooltip = tooltipOf(page);
    await standsStill(tooltip);

    await expect(tooltip).toHaveText("ẤỄỖỰ ấễỗự: chữ nghiêng");
    await expect(tooltip).toHaveCSS("line-height", "18px");
    await expect(tooltip).toHaveCSS("overflow", "visible");
  });
});

test.describe("busy and disabled", () => {
  test("a busy button reads as disabled, is dimmed to half, takes focus, and still says that it is on", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/on-busy"));
    const button = page.getByRole("button", { name: "Đang ghim…" });

    await pressTab(page);

    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toHaveCSS("opacity", "0.5");
    await expect(button).toHaveCSS("pointer-events", "none");
  });

  test("a disabled button is dimmed to half, takes no focus, and shows no tooltip under the pointer", async ({
    page,
  }: Fixtures) => {
    await page.clock.install();
    await open(page, addressOf("jade", "light", "toggle-button/off-disabled"));
    const button = page.getByRole("button", { name: "Chưa chọn chữ nào" });

    await pressTab(page);
    const square = await boxOf(button);
    await page.mouse.move((square.left + square.right) / 2, square.top + 20);
    await page.clock.runFor(2000);

    await expect(button).toBeDisabled();
    await expect(button).not.toBeFocused();
    await expect(button).toHaveCSS("opacity", "0.5");
    await expect(tooltipOf(page)).toHaveCount(0);
  });
});

test.describe("in forced colors, which drops a tint", () => {
  test("its edge, 1 px wide and transparent, is drawn", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toggle-button/off"));
    const button = page.getByRole("button", { name: "Chữ nghiêng" });

    await expect(button).toHaveCSS("border-top-width", "1px");
    await expect(button).toHaveCSS("border-top-color", TRANSPARENT);

    await forceColors(page);

    await expect(button).not.toHaveCSS("border-top-color", TRANSPARENT);
  });

  test("one that is on is filled in the system's color of what is selected, with its icon in the color that goes on it", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    await open(page, addressOf("jade", "light", "toggle-button/on"));
    const button = page.getByRole("button", { name: "Chữ nghiêng đang bật" });
    const selected = await systemColorOf(page, "Highlight");

    expect(selected).not.toBe(await systemColorOf(page, "Canvas"));
    await expect(button).toHaveCSS("background-color", selected);
    await expect(button).toHaveCSS(
      "color",
      await systemColorOf(page, "HighlightText"),
    );
  });

  test("the word of one that is on has no plate behind it, which would hide it, and its ring takes the system's color", async ({
    page,
  }: Fixtures) => {
    await forceColors(page);
    await open(page, addressOf("jade", "light", "toggle-button/word-on"));
    const button = page.locator("main button[aria-pressed='true']");
    await pressTab(page);

    await expect(button).toBeFocused();
    await expect(button).toHaveCSS("forced-color-adjust", "none");
    await expect(button).toHaveCSS(
      "outline-color",
      await systemColorOf(page, "Highlight"),
    );
  });

  test("one that is off is not filled in that color", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    await open(page, addressOf("jade", "light", "toggle-button/off"));

    await expect(
      page.getByRole("button", { name: "Chữ nghiêng" }),
    ).not.toHaveCSS("background-color", await systemColorOf(page, "Highlight"));
  });
});
