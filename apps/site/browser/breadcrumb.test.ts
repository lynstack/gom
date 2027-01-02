/**
 * The contract of Breadcrumb, on the cases the site draws: what a person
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
  violationsOf,
} from "./site.ts";
import { expect } from "@playwright/test";
import { pressTab } from "./engines.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The narrowest screen that the library is made for, and one with room for a row that is whole. */
const PHONE = { height: 640, width: 320 };
const DESKTOP = { height: 640, width: 900 };

/** Opens a case of the breadcrumb in violet and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("violet", "light", `breadcrumb/${name}`));
}

/** What is read of an item of the row. */
interface Item {
  readonly checkVisibility: () => boolean;
  readonly querySelector: (selector: "button") => {
    readonly ariaLabel: string | null;
  } | null;
  readonly textContent: string | null;
}

/** What a screen reader meets in the row: each item that shows, by its words or by the name of its button. */
async function rowOf(page: Page): Promise<readonly string[]> {
  const items = await page
    .locator("ol[data-part='list'] > li")
    .evaluateAll((found: readonly Item[]) =>
      found
        .filter((item: Item) => item.checkVisibility())
        .map(
          (item: Item) =>
            item.querySelector("button")?.ariaLabel ?? item.textContent ?? "",
        ),
    );
  return items;
}

/** The button of the menu that the row shows. */
function moreOf(page: Page): Locator {
  return page.getByRole("button", { name: "Các cấp ở giữa" });
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: the pages above are in muted-foreground, the current one in foreground, and its open menu passes axe`, async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize(DESKTOP);
    await open(page, addressOf(theme, scheme, "breadcrumb/five-above"));

    await expect(page.getByRole("link", { name: "Cửa hàng" })).toHaveCSS(
      "color",
      await colorOf(page, "muted-foreground"),
    );
    await expect(page.locator("[aria-current='page']")).toHaveCSS(
      "color",
      await colorOf(page, "foreground"),
    );
    await moreOf(page).click();
    await standsStill(page.getByRole("menu"));
    await expect(page.getByRole("menuitem")).toHaveText([
      "Kho miền Nam",
      "Gốm gia dụng",
      "Bát đĩa",
    ]);
    expect(await violationsOf(page)).toEqual([]);
  });
}

test("shows the first page and the one above where there is room, and on a phone the one above alone, in one row", async ({
  page,
}: Fixtures) => {
  await page.setViewportSize(DESKTOP);
  await openCase(page, "five-above");
  expect(await rowOf(page)).toEqual([
    "Cửa hàng",
    "Các cấp ở giữa",
    "Men lam",
    "Bát cơm men lam",
  ]);

  await page.setViewportSize(PHONE);

  expect(await rowOf(page)).toEqual([
    "Các cấp ở giữa",
    "Men lam",
    "Bát cơm men lam",
  ]);
  await moreOf(page).click();
  await expect(page.getByRole("menuitem")).toHaveCount(4);
});

test("cuts names that are too long, and never the row, which stays one line", async ({
  page,
}: Fixtures) => {
  await page.setViewportSize(PHONE);
  await openCase(page, "long-names");
  const row = page.getByRole("navigation", { name: "Tên dài" });

  expect(await overflowOf(row)).toBe(0);
  expect(await overflowOf(page.locator("html"))).toBe(0);
  const height = await row.evaluate(
    (node: Element) => node.getBoundingClientRect().height,
  );
  expect(height).toBeLessThanOrEqual(44);
});

test("follows a link of the menu by the keyboard", async ({
  page,
}: Fixtures) => {
  await page.setViewportSize(DESKTOP);
  await openCase(page, "five-above");
  await pressTab(page);
  await pressTab(page);
  await expect(moreOf(page)).toBeFocused();

  await page.keyboard.press("Enter");
  await standsStill(page.getByRole("menu"));
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/#gom$/u);
});

test("@coarse a link and the button of the menu are 44 px tall", async ({
  page,
}: Fixtures) => {
  await page.setViewportSize(PHONE);
  await openCase(page, "five-above");

  await expect(page.getByRole("link", { name: "Men lam" })).toHaveCSS(
    "height",
    "44px",
  );
  await expect(moreOf(page)).toHaveCSS("height", "44px");
});
