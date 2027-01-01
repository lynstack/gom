/**
 * The contract of IconButton, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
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
import { forceColors, pressTab } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Each variant with a fill: the name of its case's button, and the tokens it is drawn with. */
const FILLED = [
  ["primary", "Thêm giọng đọc", "primary", "primary-foreground"],
  ["secondary", "Đổi tên", "secondary", "secondary-foreground"],
  ["outline", "Tải xuống", "card", "foreground"],
  ["destructive", "Xóa vĩnh viễn", "destructive", "destructive-foreground"],
  ["success", "Đang đồng bộ", "success", "success-foreground"],
  ["warning", "Mất kết nối", "warning", "warning-foreground"],
] as const;

/** Each variant that hovers to the fill of `accent`. */
const NEUTRAL = [
  ["secondary", "Đổi tên"],
  ["outline", "Tải xuống"],
  ["ghost", "Tùy chọn khác"],
] as const;

/** Each variant whose edge is not seen at rest. */
const EDGELESS = [
  ["primary", "Thêm giọng đọc"],
  ["secondary", "Đổi tên"],
  ["ghost", "Tùy chọn khác"],
  ["destructive", "Xóa vĩnh viễn"],
  ["active", "Tiêu đề"],
  ["success", "Đang đồng bộ"],
  ["warning", "Mất kết nối"],
] as const;

/** Each size: its case, the name of its button, its side and its corner. */
const SIZES = [
  ["icon-button/xs", "Tải bản nhỏ nhất", 28, "8px"],
  ["icon-button/sm", "Tải bản nhỏ", 32, "10px"],
  ["icon-button/outline", "Tải xuống", 40, "12px"],
  ["icon-button/lg", "Tải bản lớn", 48, "14px"],
] as const;

/** Each size under a finger: its case, the name of its button, and its side. */
const UNDER_A_FINGER = [
  ["icon-button/xs", "Tải bản nhỏ nhất", 44],
  ["icon-button/sm", "Tải bản nhỏ", 44],
  ["icon-button/outline", "Tải xuống", 44],
  ["icon-button/lg", "Tải bản lớn", 48],
] as const;

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** How opaque a key in a tooltip lays `background` on it, in percent. */
const KEY_TINT = 20;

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
  readonly middle: number;
  readonly right: number;
  readonly top: number;
}> {
  const box = await locator.evaluate((node: Element) => {
    const { bottom, left, right, top, width } = node.getBoundingClientRect();
    return { bottom, left, middle: left + width / 2, right, top };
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
    for (const [variant, name, fill, text] of FILLED) {
      test(`${variant} is a button named by its label, in ${fill} and ${text}`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `icon-button/${variant}`));
        const button = page.getByRole("button", { name });

        await expect(button).toHaveAttribute("type", "button");
        await expect(button).toHaveCSS(
          "background-color",
          await colorOf(page, fill),
        );
        await expect(button).toHaveCSS("color", await colorOf(page, text));
      });
    }

    test("ghost, which a button is when nothing is chosen, has no fill, and its icon is in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "icon-button/ghost"));
      const button = page.getByRole("button", { name: "Tùy chọn khác" });

      await expect(button).toHaveCSS("background-color", TRANSPARENT);
      await expect(button).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
    });

    for (const [variant, name] of NEUTRAL) {
      test(`hovered, ${variant} takes the fill of accent`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `icon-button/${variant}`));
        const button = page.getByRole("button", { name });

        await button.hover();

        await expect(button).toHaveCSS(
          "background-color",
          await colorOf(page, "accent"),
        );
      });
    }

    test("Tab moves focus to it, shows the ring 2 px wide and 2 px away, and its name in a tooltip, in foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "icon-button/ghost"));
      const button = page.getByRole("button", { name: "Tùy chọn khác" });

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
      await expect(tooltip).toHaveText("Tùy chọn khác");
      await expect(tooltip).toHaveCSS(
        "background-color",
        await colorOf(page, "foreground"),
      );
      expect(await violationsOf(page)).toStrictEqual([]);
    });

    test("each key of its shortcut is drawn as a key, in the color of its name", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "icon-button/shortcut"));

      await pressTab(page);
      const tooltip = tooltipOf(page);
      await standsStill(tooltip);
      const keys = tooltip.locator("kbd");

      await expect(keys).toHaveText(["Ctrl", "S"]);
      await expect(keys.first()).toHaveCSS(
        "background-color",
        await tintOf(page, "background", KEY_TINT),
      );
      await expect(keys.first()).toHaveCSS(
        "color",
        await colorOf(page, "background"),
      );
      await expect(page.getByRole("button")).toHaveAccessibleName("Tải xuống");
    });
  });
}

test.describe("in each size", () => {
  for (const [address, name, side, corner] of SIZES) {
    test(`${address} is a square of ${side} px, with a corner of ${corner}`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const button = page.getByRole("button", { name });

      expect(await sidesOf(button)).toStrictEqual([side, side]);
      await expect(button).toHaveCSS("border-top-left-radius", corner);
    });
  }

  for (const [address, name, coarse] of UNDER_A_FINGER) {
    test(`${address} is a square of ${coarse} px under a finger @coarse`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));

      expect(await sidesOf(page.getByRole("button", { name }))).toStrictEqual([
        coarse,
        coarse,
      ]);
    });
  }

  test("its icon is in the middle of the square", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "icon-button/outline"));
    const button = page.getByRole("button", { name: "Tải xuống" });
    const square = await boxOf(button);
    const icon = await boxOf(button.locator("svg"));

    expect(icon.left - square.left).toBeCloseTo(square.right - icon.right, 1);
    expect(icon.top - square.top).toBeCloseTo(square.bottom - icon.bottom, 1);
  });

  test("it does not shrink in a row too narrow for it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "icon-button/toolbar"));
    const button = page.getByRole("button", { name: "Share" });
    await button.evaluate((node: Element) => {
      node.parentElement?.setAttribute("style", "width: 40px");
    });

    expect(await sidesOf(button)).toStrictEqual([32, 32]);
  });
});

test.describe("its name, in a tooltip", () => {
  test("is read once: the button is named by its label, and the tooltip is for the eye alone", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "icon-button/ghost"));
    const button = page.getByRole("button", { name: "Tùy chọn khác" });
    await pressTab(page);
    await standsStill(tooltipOf(page));

    await expect(button).toHaveAccessibleName("Tùy chọn khác");
    await expect(button).toHaveAccessibleDescription("");
    await expect(tooltipOf(page)).toHaveAttribute("aria-hidden", "true");
    await expect(page.getByRole("tooltip")).toHaveCount(0);
  });

  test("shows once the pointer rests on the button, and leaves the page once the pointer has left", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "icon-button/ghost"));
    const atRest = await drawnInBody(page).count();

    await page.getByRole("button", { name: "Tùy chọn khác" }).hover();

    await expect(tooltipOf(page)).toHaveText("Tùy chọn khác");

    await page.mouse.move(300, 300);

    await expect(drawnInBody(page)).toHaveCount(atRest);
  });

  test("Escape hides it, and the focus stays on the button", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "icon-button/ghost"));
    const atRest = await drawnInBody(page).count();
    await pressTab(page);
    await standsStill(tooltipOf(page));

    await page.keyboard.press("Escape");

    await expect(drawnInBody(page)).toHaveCount(atRest);
    await expect(
      page.getByRole("button", { name: "Tùy chọn khác" }),
    ).toBeFocused();
  });

  test("has stacked accents whole", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "icon-button/stacked-accents"));
    await pressTab(page);
    const tooltip = tooltipOf(page);
    await standsStill(tooltip);

    await expect(tooltip).toHaveText("ẤỄỖỰ ấễỗự: tải xuống");
    await expect(tooltip).toHaveCSS("line-height", "18px");
    await expect(tooltip).toHaveCSS("overflow", "visible");
  });

  test("at the top corner of the screen, is under the button and moved in, with its arrow on the button", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 640, width: 320 });
    await open(page, addressOf("jade", "light", "icon-button/at-the-edge"));
    await pressTab(page);
    const tooltip = tooltipOf(page);
    await standsStill(tooltip);
    const button = await boxOf(
      page.getByRole("button", { name: "Tải xuống toàn bộ" }),
    );
    const box = await boxOf(tooltip);
    const arrow = await boxOf(tooltip.locator("[data-part='arrow']"));

    expect(box.top).toBeCloseTo(button.bottom + 10, 0);
    // A box is placed to a part of a pixel.
    expect(box.right).toBeLessThan(320 - 8 + 0.5);
    expect(Math.abs(arrow.middle - button.middle)).toBeLessThan(1);
  });

  test("from one button of a toolbar to the next, shows the next name at once", async ({
    page,
  }: Fixtures) => {
    await page.clock.install();
    await open(page, addressOf("jade", "light", "icon-button/toolbar"));
    await page.getByRole("button", { name: "Copy the link" }).hover();
    await page.clock.runFor(500);
    await expect(tooltipOf(page)).toHaveText("Copy the link");

    await page.getByRole("button", { name: "Share" }).hover();

    await expect(tooltipOf(page).filter({ hasText: "Share" })).toHaveCSS(
      "animation-name",
      "none",
    );
  });

  test("a finger sees none @coarse", async ({ page }: Fixtures) => {
    await page.clock.install();
    await open(page, addressOf("jade", "light", "icon-button/ghost"));
    await page.getByRole("button", { name: "Tùy chọn khác" }).tap();

    await page.clock.runFor(2000);

    await expect(tooltipOf(page)).toHaveCount(0);
  });
});

test.describe("a press", () => {
  test("makes it give, to a scale of 0.97", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "icon-button/primary"));
    const button = page.getByRole("button", { name: "Thêm giọng đọc" });

    await button.hover();
    await page.mouse.down();

    await expect(button).toHaveCSS("scale", "0.97");

    await page.mouse.up();

    await expect(button).toHaveCSS("scale", "none");
  });

  test("moves nothing with reduced motion", async ({ page }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, addressOf("jade", "light", "icon-button/primary"));
    const button = page.getByRole("button", { name: "Thêm giọng đọc" });

    await button.hover();
    await page.mouse.down();

    await expect(button).toHaveCSS("scale", "none");

    await page.mouse.up();
  });
});

test.describe("busy and disabled", () => {
  test("a busy button reads as disabled, is dimmed to half, takes focus, and shows its name for the keyboard", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "icon-button/ghost-busy"));
    const button = page.getByRole("button", { name: "Đang tải xuống…" });

    await pressTab(page);

    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(button).toHaveCSS("opacity", "0.5");
    await expect(button).toHaveCSS("pointer-events", "none");
    await expect(tooltipOf(page)).toHaveText("Đang tải xuống…");
  });

  test("a disabled button is dimmed to half, takes no focus, and shows no tooltip under the pointer", async ({
    page,
  }: Fixtures) => {
    await page.clock.install();
    await open(page, addressOf("jade", "light", "icon-button/ghost-disabled"));
    const button = page.getByRole("button", { name: "Chưa có gì để tải" });

    await pressTab(page);
    const square = await boxOf(button);
    await page.mouse.move(square.middle, square.top + 20);
    await page.clock.runFor(2000);

    await expect(button).toBeDisabled();
    await expect(button).not.toBeFocused();
    await expect(button).toHaveCSS("opacity", "0.5");
    await expect(tooltipOf(page)).toHaveCount(0);
  });
});

test.describe("the edge of a variant that shows none at rest", () => {
  for (const [variant, name] of EDGELESS) {
    test(`${variant}: 1 px wide and transparent, and drawn in forced colors`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `icon-button/${variant}`));
      const button = page.getByRole("button", { name });

      await expect(button).toHaveCSS("border-top-width", "1px");
      await expect(button).toHaveCSS("border-top-color", TRANSPARENT);

      await forceColors(page);

      await expect(button).not.toHaveCSS("border-top-color", TRANSPARENT);
    });
  }

  test("outline has an edge that is seen, 1 px wide, in input", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "icon-button/outline"));
    const button = page.getByRole("button", { name: "Tải xuống" });

    await expect(button).toHaveCSS("border-top-width", "1px");
    await expect(button).toHaveCSS(
      "border-top-color",
      await colorOf(page, "input"),
    );
  });
});

test.describe("as the button of a menu", () => {
  test("its name shows above it by the keyboard, it opens the menu that its label names, and the name leaves", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "menu/at-the-end"));
    await page.addStyleTag({ content: "main { padding-top: 120px }" });
    const button = page.getByRole("button", { name: "More options" });

    await pressTab(page);
    const tooltip = tooltipOf(page);
    await standsStill(tooltip);
    const square = await boxOf(button);
    const box = await boxOf(tooltip);

    expect(await sidesOf(button)).toStrictEqual([40, 40]);
    expect(box.bottom).toBeCloseTo(square.top - 10, 0);
    await expect(tooltip).toHaveText("More options");

    await page.keyboard.press("Enter");

    await standsStill(page.getByRole("menu", { name: "More options" }));
    await expect(tooltipOf(page)).toHaveCount(0);
    await expect(button).toHaveAttribute("aria-expanded", "true");
  });
});
