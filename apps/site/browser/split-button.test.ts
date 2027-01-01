/**
 * The contract of SplitButton, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  colorOf,
  open,
  overflowOf,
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

/** Each variant: the tokens of its fill and of its text. */
const VARIANTS = [
  ["primary", "primary", "primary-foreground"],
  ["secondary", "secondary", "secondary-foreground"],
  ["outline", "card", "foreground"],
] as const;

/** Each size: its case, its height, which is the second button's width too, its outer corner and its arrow. */
const SIZES = [
  ["split-button/sm", { arrow: 16, corner: "10px", side: 32 }],
  ["split-button/compact", { arrow: 16, corner: "10px", side: 36 }],
  ["split-button/primary", { arrow: 20, corner: "12px", side: 40 }],
] as const;

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** How opaque the fill of `primary` is under the pointer, in percent. */
const HOVERED = 90;

/** The button of the main action. */
function actionOf(page: Page): Locator {
  return page.locator("[data-part='action-trigger']");
}

/** The button that opens the menu. */
function moreOf(page: Page): Locator {
  return page.getByRole("button", { name: "Cách chia sẻ khác" });
}

/** Where what `locator` finds stands, in px from the screen's corner, and its size. */
async function boxOf(locator: Readonly<Locator>): Promise<{
  readonly bottom: number;
  readonly height: number;
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly width: number;
}> {
  const box = await locator.evaluate((node: Element) => {
    const { bottom, height, left, right, top, width } =
      node.getBoundingClientRect();
    return { bottom, height, left, right, top, width };
  });
  return box;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    for (const [variant, fill, text] of VARIANTS) {
      test(`${variant} is two buttons in ${fill} and ${text}`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `split-button/${variant}`));

        const drawn = await colorOf(page, fill);
        const words = await colorOf(page, text);

        await expect(actionOf(page)).toHaveCSS("background-color", drawn);
        await expect(moreOf(page)).toHaveCSS("background-color", drawn);
        await expect(actionOf(page)).toHaveCSS("color", words);
        await expect(moreOf(page)).toHaveCSS("color", words);
        expect(await violationsOf(page)).toStrictEqual([]);
      });
    }

    test("each button is hovered alone, and the second stays so while its menu is open", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "split-button/primary"));
      const atRest = await colorOf(page, "primary");
      const hovered = await tintOf(page, "primary", HOVERED);

      await actionOf(page).hover();

      await expect(actionOf(page)).toHaveCSS("background-color", hovered);
      await expect(moreOf(page)).toHaveCSS("background-color", atRest);

      await moreOf(page).click();
      const menu = page.getByRole("menu", { name: "Cách chia sẻ khác" });
      await standsStill(menu);
      await menu.hover();

      await expect(moreOf(page)).toHaveCSS("background-color", hovered);
      await expect(actionOf(page)).toHaveCSS("background-color", atRest);
      expect(await violationsOf(page)).toStrictEqual([]);
    });
  });
}

test.describe("in each size", () => {
  for (const [address, { arrow, corner, side }] of SIZES) {
    test(`${address} is ${side} px tall, with a second button as wide, and its outer corners alone are round`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const more = await boxOf(moreOf(page));
      const { height } = await boxOf(actionOf(page));
      const { width } = await boxOf(moreOf(page).locator("svg"));

      expect([height, more.height, more.width, width]).toStrictEqual([
        side,
        side,
        side,
        arrow,
      ]);
      await expect(actionOf(page)).toHaveCSS(
        "border-radius",
        `${corner} 0px 0px ${corner}`,
      );
      await expect(moreOf(page)).toHaveCSS(
        "border-radius",
        `0px ${corner} ${corner} 0px`,
      );
    });

    test(`${address} is 44 px tall under a finger, with a second button of 44 px @coarse`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const more = await boxOf(moreOf(page));
      const { height } = await boxOf(actionOf(page));

      expect([height, more.height, more.width]).toStrictEqual([44, 44, 44]);
    });
  }
});

test.describe("where the two buttons meet", () => {
  test("two fills are 1 px apart, and the page shows between them", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "split-button/primary"));
    const action = await boxOf(actionOf(page));
    const more = await boxOf(moreOf(page));

    expect(more.left - action.right).toBeCloseTo(1, 3);
    await expect(page.locator("[data-part='root']")).toHaveCSS(
      "background-color",
      TRANSPARENT,
    );
  });

  test("in outline they touch and share one line, in input", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "split-button/outline"));
    const action = await boxOf(actionOf(page));
    const more = await boxOf(moreOf(page));

    expect(more.left - action.right).toBeCloseTo(0, 3);
    await expect(actionOf(page)).toHaveCSS("border-right-width", "1px");
    await expect(actionOf(page)).toHaveCSS(
      "border-right-color",
      await colorOf(page, "input"),
    );
    await expect(moreOf(page)).toHaveCSS("border-left-width", "0px");
    await expect(moreOf(page)).toHaveCSS("border-right-width", "1px");
  });

  test("forced colors draws the edge of each", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "split-button/primary"));
    await forceColors(page);

    await expect(actionOf(page)).not.toHaveCSS(
      "border-right-color",
      TRANSPARENT,
    );
    await expect(moreOf(page)).not.toHaveCSS("border-left-color", TRANSPARENT);
  });
});

test.describe("by the keyboard", () => {
  test("Tab goes to the main action, whose ring is over the second button, then to the second, whose name shows", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "split-button/primary"));

    await pressTab(page);

    await expect(actionOf(page)).toBeFocused();
    await expect(actionOf(page)).toHaveCSS("outline-width", "2px");
    await expect(actionOf(page)).toHaveCSS("z-index", "1");
    await expect(moreOf(page)).toHaveCSS("z-index", "auto");

    await pressTab(page);

    await expect(moreOf(page)).toBeFocused();
    await expect(moreOf(page)).toHaveCSS("outline-width", "2px");
    await expect(page.locator("[role='tooltip']")).toHaveText(
      "Cách chia sẻ khác",
    );
  });

  test("the name of the second button shows in the middle of it, not of the two", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "split-button/primary"));
    await page.addStyleTag({ content: "main { padding: 120px 200px }" });

    await pressTab(page);
    await pressTab(page);
    const tooltip = page.locator("[role='tooltip']");
    await standsStill(tooltip);
    const words = await boxOf(tooltip);
    const more = await boxOf(moreOf(page));

    expect(words.bottom).toBeLessThan(more.top);
    expect(
      Math.abs(words.left + words.right - more.left - more.right),
    ).toBeLessThan(2);
  });

  test("Enter on the second button opens the menu 4 px under it, at its end, and Escape gives the focus back", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "split-button/primary"));
    await page.addStyleTag({ content: "main { padding-inline: 200px }" });

    await moreOf(page).press("Enter");
    const menu = page.getByRole("menu", { name: "Cách chia sẻ khác" });
    await standsStill(menu);
    const list = await boxOf(menu);
    const more = await boxOf(moreOf(page));

    expect(list.top - more.bottom).toBeCloseTo(4, 0);
    expect(Math.abs(list.right - more.right)).toBeLessThan(1);

    await page.keyboard.press("Escape");

    await expect(menu).toHaveCount(0);
    await expect(moreOf(page)).toBeFocused();
  });
});

test.describe("busy and disabled", () => {
  test("busy dims the main action alone, and the menu still opens", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "split-button/busy"));

    await expect(actionOf(page)).toHaveAttribute("aria-disabled", "true");
    await expect(actionOf(page)).toHaveCSS("opacity", "0.5");
    await expect(moreOf(page)).toHaveCSS("opacity", "1");

    await moreOf(page).click();

    await expect(page.getByRole("menuitem").first()).toBeVisible();
  });

  test("disabled dims both, and neither takes the focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "split-button/disabled"));

    await pressTab(page);

    await expect(actionOf(page)).toBeDisabled();
    await expect(moreOf(page)).toBeDisabled();
    await expect(actionOf(page)).toHaveCSS("opacity", "0.5");
    await expect(moreOf(page)).toHaveCSS("opacity", "0.5");
    await expect(page.locator("main :focus")).toHaveCount(0);
  });
});

test.describe("its width", () => {
  test("a long label wraps, and the second button is as tall as the first", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 640, width: 320 });
    await open(page, addressOf("jade", "light", "split-button/long-label"));
    const action = await boxOf(actionOf(page));
    const more = await boxOf(moreOf(page));

    expect(action.height).toBeGreaterThan(40);
    expect(more.height).toBeCloseTo(action.height, 3);
    expect(more.width).toBe(40);
    expect(await overflowOf(page.locator("html"))).toBe(0);
  });

  test("filling its place, the main action takes the room", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "split-button/full-width"));
    const root = await boxOf(page.locator("[data-part='root']"));
    const action = await boxOf(actionOf(page));
    const more = await boxOf(moreOf(page));

    expect(root.width).toBe(288);
    expect(more.width).toBe(40);
    expect(action.width).toBeCloseTo(288 - 40 - 1, 3);
  });
});
