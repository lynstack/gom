/**
 * The contract of Sidebar, on the cases the site draws: what a person and
 * a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  NO_TIME,
  forceColors,
  hidesBarElement,
  pressTab,
  systemColorOf,
} from "./engines.ts";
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
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The name of a page that no row has room for, the one after the submenu. */
const LONG = "Lò và nhiệt độ của những mẻ nung trong năm ngoái";

/** Opens a case of the sidebar in jade and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("jade", "light", `sidebar/${name}`));
}

/** The link named `name`. */
function link(page: Page, name: string): Locator {
  return page.getByRole("link", { exact: true, name });
}

/** The button named `name`. */
function button(page: Page, name: string): Locator {
  return page.getByRole("button", { exact: true, name });
}

/** The column, or what the sheet holds. */
function sidebarOf(page: Page): Locator {
  return page.getByRole("navigation");
}

/** The row of the submenu of the cases. */
function submenu(page: Page): Locator {
  return button(page, "Công thức men");
}

/** One measure of the box of what `locator` finds, in px. */
async function measureOf(
  locator: Readonly<Locator>,
  measure: "height" | "width" | "x" | "y",
): Promise<number> {
  const length = await locator.evaluate(
    (node: Element, name: "height" | "width" | "x" | "y") =>
      node.getBoundingClientRect()[name],
    measure,
  );
  return length;
}

/** The middle of each icon of the sidebar, across, in px from its edge. */
async function axesOf(page: Page): Promise<readonly number[]> {
  const axes = await sidebarOf(page).evaluate((nav: Element) =>
    [...nav.querySelectorAll("[data-part$='icon']")].map((icon: Element) => {
      const { left, width } = icon.getBoundingClientRect();
      return Math.round(left + width / 2 - nav.getBoundingClientRect().left);
    }),
  );
  return axes;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("the page that is open is primary on a tint of it, another takes accent on hover, and it passes axe", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "sidebar/open-page"));
      const current = link(page, "Việc của tôi");
      const other = link(page, "Trợ giúp");

      await expect(current).toHaveCSS("color", await colorOf(page, "primary"));
      await expect(current).toHaveCSS(
        "background-color",
        await tintOf(page, "primary", 10),
      );

      await other.hover();

      await expect(other).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await standsStill(other);

      expect(await violationsOf(page)).toStrictEqual([]);
    });

    test("collapsed, with the pages of a row in a box beside it, it passes axe", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "sidebar/collapsed"));
      await submenu(page).press("Enter");
      await standsStill(page.getByRole("dialog"));

      expect(await violationsOf(page)).toStrictEqual([]);
    });
  });
}

test.describe("as it collapses", () => {
  test("it goes from 256 to 60 px in 200 ms, no icon moves sideways, and the button stays under the pointer with the focus", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "open-page");
    const nav = sidebarOf(page);
    const axes = await axesOf(page);
    const top = await measureOf(button(page, "Thu gọn"), "y");

    expect(await measureOf(nav, "width")).toBe(256);
    await expect(nav).toHaveCSS("transition-duration", "0.2s");
    expect(axes).toStrictEqual(axes.map(() => 30));

    await button(page, "Thu gọn").press("Enter");
    await standsStill(nav);

    expect(await measureOf(nav, "width")).toBe(60);
    expect(await axesOf(page)).toStrictEqual(axes);
    expect(await measureOf(button(page, "Mở rộng"), "y")).toBe(top);
    await expect(button(page, "Mở rộng")).toBeFocused();
  });

  test("the page beside it takes the room", async ({ page }: Fixtures) => {
    await openCase(page, "open-page");
    const words = page.getByText("Đang mở #viec");
    const before = await measureOf(words, "x");

    await button(page, "Thu gọn").click();
    await standsStill(sidebarOf(page));

    expect(before - (await measureOf(words, "x"))).toBe(196);
  });

  test("its words are out of sight, and a row still says its name and its number", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "collapsed");
    const row = link(page, "Hộp thư 12");

    await expect(row.locator("[data-part='item-text']")).toHaveCSS(
      "opacity",
      "0",
    );
    await expect(row.locator("[data-part='mark']")).toHaveCSS("opacity", "1");

    await row.hover();

    await expect(page.locator("[role='tooltip']")).toHaveText("Hộp thư · 12");
  });

  test("with reduced motion it takes no time", async ({ page }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openCase(page, "open-page");

    await expect(sidebarOf(page)).toHaveCSS("transition-duration", NO_TIME);
  });

  test("more rows than fit scroll between the header and the button, and draw no bar over the icons", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "scrolls");
    const body = page.locator("[data-part='body']");
    const top = await measureOf(button(page, "Thu gọn"), "y");
    await link(page, "Mẻ nung 20").scrollIntoViewIfNeeded();

    expect(await measureOf(button(page, "Thu gọn"), "y")).toBe(top);

    await button(page, "Thu gọn").press("Enter");

    await expect(body).toHaveCSS("scrollbar-width", "none");
    expect(await hidesBarElement(body)).toBe(true);
  });
});

test.describe("its rows", () => {
  test("are 36 px tall, 2 px apart, and cut a name that is too long", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "open-page");
    const first = link(page, "Hộp thư 12");
    const next = link(page, "Việc của tôi");

    expect(await measureOf(first, "height")).toBe(36);
    expect((await measureOf(next, "y")) - (await measureOf(first, "y"))).toBe(
      38,
    );
    expect(await overflowOf(page.getByText(LONG))).toBeGreaterThan(0);
    expect(await overflowOf(page.locator("[data-part='body']"))).toBe(0);
  });

  test("take the focus one after the other, with a ring inside their edge", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "open-page");
    await pressTab(page);

    await expect(link(page, "Hộp thư 12")).toBeFocused();
    await expect(link(page, "Hộp thư 12")).toHaveCSS("outline-offset", "-2px");

    await pressTab(page);

    await expect(link(page, "Việc của tôi")).toBeFocused();
  });

  test("open the page through the app's router", async ({ page }: Fixtures) => {
    await openCase(page, "open-page");
    await link(page, "Men lam").click();

    await expect(page.getByText("Đang mở #men-lam")).toBeVisible();
    await expect(link(page, "Men lam")).toHaveAttribute("aria-current", "page");
    await expect(link(page, "Việc của tôi")).not.toHaveAttribute(
      "aria-current",
    );
  });
});

test.describe("a submenu", () => {
  test("folds its pages out of sight and out of reach, and its row takes the look of the one that is open", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "page-in-submenu");

    await expect(submenu(page)).not.toHaveCSS(
      "color",
      await colorOf(page, "primary"),
    );

    await submenu(page).press("Enter");

    await expect(link(page, "Men lam")).toBeHidden();
    await expect(submenu(page)).toHaveCSS(
      "color",
      await colorOf(page, "primary"),
    );
    await expect(submenu(page)).toHaveCSS(
      "background-color",
      await tintOf(page, "primary", 10),
    );
  });

  test("starts its pages where the words of its row do", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "page-in-submenu");

    expect(await measureOf(page.getByText("Men lam"), "x")).toBe(
      await measureOf(page.getByText("Công thức men"), "x"),
    );
  });

  test("collapsed, opens them in a box beside its row: Tab goes through it to the next row, and Escape gives the focus back", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "collapsed");
    const row = submenu(page);
    await row.press("Enter");
    const box = page.getByRole("dialog", { name: "Công thức men" });
    await standsStill(box);
    const end = (await measureOf(row, "x")) + (await measureOf(row, "width"));

    expect((await measureOf(box, "x")) - end).toBe(8);
    await expect(link(page, "Men lam")).toBeFocused();

    // From the last page in the box, Tab goes on after the row it is of.
    await pressTab(page);
    await pressTab(page);

    await expect(link(page, LONG)).toBeFocused();
    await expect(box).toBeHidden();

    await row.press("Enter");

    await expect(link(page, "Men lam")).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(box).toBeHidden();
    await expect(row).toBeFocused();
  });

  test("collapsed, closes the box when the same row is pressed again, and when a page is followed", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "collapsed");
    const box = page.getByRole("dialog");
    await submenu(page).click();
    await standsStill(box);
    await submenu(page).click();

    await expect(box).toBeHidden();

    await submenu(page).click();
    await link(page, "Men lam").click();

    await expect(box).toBeHidden();
    await expect(page.getByText("Đang mở #men-lam")).toBeVisible();
  });
});

test("the account opens its menu from a row of the footer, wide and collapsed", async ({
  page,
}: Fixtures) => {
  await openCase(page, "collapsed");
  await button(page, "Nguyễn Ánh Lan").click();
  await page.getByRole("menuitem", { name: "Cài đặt" }).click();

  await expect(page.getByText("Đang mở #cai-dat")).toBeVisible();

  await button(page, "Mở rộng").click();
  await button(page, "Nguyễn Ánh Lan").click();

  await expect(page.getByRole("menuitem", { name: "Cài đặt" })).toBeVisible();
});

test("in forced colors the page that is open is in the system's selection color, and so is the row that hides it", async ({
  page,
}: Fixtures) => {
  await forceColors(page);
  await openCase(page, "folded");
  const highlight = await systemColorOf(page, "Highlight");

  await expect(submenu(page)).toHaveCSS("background-color", highlight);

  await submenu(page).click();

  await expect(link(page, "Men rạn 3")).toHaveCSS(
    "background-color",
    highlight,
  );
  await expect(link(page, "Men rạn 3")).toHaveCSS(
    "color",
    await systemColorOf(page, "HighlightText"),
  );
});

test.describe("on a phone", () => {
  test("@coarse it is a sheet with the same links, each 44 px tall, which closes when one is followed", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "open-page");

    await expect(sidebarOf(page)).toBeHidden();

    await button(page, "Mở Xưởng đang mở").click();
    const sheet = page.getByRole("dialog", { name: "Xưởng đang mở" });
    await standsStill(sheet);

    expect(await measureOf(link(page, "Trợ giúp"), "height")).toBe(44);
    expect(await overflowOf(sheet)).toBe(0);
    expect(await violationsOf(page)).toStrictEqual([]);

    await link(page, "Hộp thư 12").click();

    await expect(sheet).toBeHidden();
    await expect(page.getByText("Đang mở #hop-thu")).toBeVisible();
  });

  test("@coarse the example closes the sheet when a page is chosen in the menu of the account", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "app");
    await button(page, "Open the menu").click();
    const sheet = page.getByRole("dialog", { name: "Studio" });
    await standsStill(sheet);

    await button(page, "Linh Nguyen").click();
    await page.getByRole("menuitem", { name: "Settings" }).click();

    await expect(sheet).toBeHidden();
    await expect(page.getByText("The page at /settings")).toBeVisible();
  });

  test("@coarse it opens a submenu in place, with no button to collapse it", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "collapsed");
    await button(page, "Mở Xưởng thu gọn").click();
    await standsStill(page.getByRole("dialog"));

    await expect(link(page, "Men rạn 3")).toBeVisible();
    await expect(button(page, "Mở rộng")).toHaveCount(0);

    await submenu(page).click();

    await expect(link(page, "Men rạn 3")).toBeHidden();
  });
});

test("a screen that narrows takes the column away, and the button of the app opens the sheet", async ({
  page,
}: Fixtures) => {
  await openCase(page, "own-button");

  await expect(button(page, "Collapse the sidebar")).toBeVisible();

  await page.setViewportSize({ height: 800, width: 767 });

  await expect(sidebarOf(page)).toBeHidden();

  await button(page, "Open the sidebar").click();

  await expect(page.getByRole("dialog", { name: "Editor" })).toBeVisible();
});
