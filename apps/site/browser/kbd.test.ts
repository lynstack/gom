/**
 * The contract of Kbd, on the cases the site draws: what a person meets,
 * whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  colorOf,
  open,
  standsStill,
  test,
  tintOf,
} from "./site.ts";
import { TYPEFACE, forceColors, pressTab } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** How opaque a key in a tooltip lays `background` on it, in percent. */
const TINT = 20;

/** The key that shows `name`. */
function keyOf(within: Readonly<Locator> | Page, name: string): Locator {
  return within.locator("kbd").getByText(name, { exact: true });
}

/** How tall what `locator` finds is, in px. */
async function heightOf(locator: Readonly<Locator>): Promise<number> {
  const height = await locator.evaluate(
    (node: Element) => node.getBoundingClientRect().height,
  );
  return height;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("a key is filled with card, in an edge of border that is thicker under it, and its name is in foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "kbd/letter"));
      const key = keyOf(page, "K");

      await expect(key).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(key).toHaveCSS("color", await colorOf(page, "foreground"));
      await expect(key).toHaveCSS(
        "border-color",
        await colorOf(page, "border"),
      );
      await expect(key).toHaveCSS("border-width", "1px 1px 2px");
    });

    test("in a tooltip, a key is a tint of background, and its name is in background", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "kbd/in-a-tooltip"));
      await pressTab(page);
      const tooltip = page.getByRole("tooltip");
      await standsStill(tooltip);
      const key = keyOf(tooltip, "Ctrl");

      await expect(key).toHaveCSS(
        "background-color",
        await tintOf(page, "background", TINT),
      );
      await expect(key).toHaveCSS("color", await colorOf(page, "background"));
    });
  });
}

test.describe("its size", () => {
  test("a letter is in a square of 20 px, with text of 12 px at weight 500", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "kbd/letter"));
    const key = keyOf(page, "K");

    await expect(key).toHaveCSS("height", "20px");
    await expect(key).toHaveCSS("width", "20px");
    await expect(key).toHaveCSS("font-size", "12px");
    await expect(key).toHaveCSS("font-weight", "500");
    await expect(key).toHaveCSS("font-family", TYPEFACE);
  });

  test("a longer name makes it wider, and stays on one line with its accents whole", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "kbd/stacked-accents"));
    const key = keyOf(page, "Phím Ễ Ỗ Ự");

    await expect(key).toHaveCSS("height", "20px");
    await expect(key).toHaveCSS("overflow", "visible");
    await expect(key).toHaveCSS("white-space", "nowrap");
  });

  test("the keys of a shortcut are 4 px apart", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "kbd/keys"));
    const [ctrl, shift] = await Promise.all(
      ["Ctrl", "Shift"].map(async (name: string) => {
        const box = await keyOf(page, name).evaluate((node: Element) => {
          const { left, right } = node.getBoundingClientRect();
          return { left, right };
        });
        return box;
      }),
    );

    expect((shift?.left ?? 0) - (ctrl?.right ?? 0)).toBeCloseTo(4, 1);
  });

  test("a line of text of 24 px is as tall with a key on it as without", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "kbd/one-key"));

    await expect(keyOf(page, "Ctrl + Shift + K")).toHaveCSS("height", "20px");

    expect(await heightOf(page.getByText("to delete the line."))).toBe(24);
  });

  test("a tooltip is as tall with a key in it as without: a key is 18 px there", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "kbd/in-a-tooltip"));
    await pressTab(page);
    const tooltip = page.getByRole("tooltip");
    await standsStill(tooltip);
    const withKeys = await heightOf(tooltip);

    await expect(keyOf(tooltip, "Ctrl")).toHaveCSS("height", "18px");

    await keyOf(tooltip, "Ctrl").evaluate((node: Element) => {
      node.parentElement?.remove();
    });

    expect(await heightOf(tooltip)).toBe(withKeys);
  });
});

test.describe("what a screen reader and a keyboard meet", () => {
  test("the keys of a tooltip are told apart in the description of its control", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "kbd/in-a-tooltip"));
    await pressTab(page);

    await expect(page.getByRole("button")).toHaveAccessibleDescription(
      "Send now Ctrl Enter",
    );
  });

  test("Tab passes a key by", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "kbd/letter"));

    await pressTab(page);

    await expect(keyOf(page, "K")).not.toBeFocused();
  });

  test("its edge is transparent in a tooltip, 1 px wide, and drawn in forced colors", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "kbd/in-a-tooltip"));
    await pressTab(page);
    const tooltip = page.getByRole("tooltip");
    await standsStill(tooltip);
    const key = keyOf(tooltip, "Ctrl");

    await expect(key).toHaveCSS("border-width", "1px");
    await expect(key).toHaveCSS("border-top-color", TRANSPARENT);

    await forceColors(page);

    await expect(key).not.toHaveCSS("border-top-color", TRANSPARENT);
  });
});
