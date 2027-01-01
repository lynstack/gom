/**
 * The contract of Tabs, on the cases the site draws: what a person and a
 * screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, TYPEFACE, hidesBarElement, pressTab } from "./engines.ts";
import { PAGES, addressOf, colorOf, open, test, violationsOf } from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** The box of what `locator` finds, each side in px from the screen's corner. */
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

/** The tab named `name`. */
function tabOf(page: Page, name: string): Locator {
  return page.getByRole("tab", { exact: true, name });
}

/** The line that the tab named `name` holds, which shows while it is selected. */
function lineOf(page: Page, name: string): Locator {
  return tabOf(page, name).locator("span").last();
}

/** Opens a case of the tabs in jade and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("jade", "light", `tabs/${name}`));
}

/** Presses `key`, and waits until the tab named `name` has the focus and is selected. */
async function moveTo(page: Page, key: string, name: string): Promise<void> {
  await page.keyboard.press(key);
  await expect(tabOf(page, name)).toBeFocused();
  await expect(tabOf(page, name)).toHaveAttribute("aria-selected", "true");
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("a tab is in muted-foreground with no fill, the selected one in foreground with a line of 2 px in primary, over a rule in border", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "tabs/sections"));
      const selected = tabOf(page, "General");
      const other = tabOf(page, "Members");

      await expect(selected).toHaveCSS(
        "color",
        await colorOf(page, "foreground"),
      );
      await expect(other).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
      await expect(other).toHaveCSS("background-color", TRANSPARENT);
      await expect(lineOf(page, "General")).toHaveCSS(
        "border-bottom-color",
        await colorOf(page, "primary"),
      );
      await expect(lineOf(page, "General")).toHaveCSS(
        "border-bottom-width",
        "2px",
      );
      await expect(lineOf(page, "Members")).toBeHidden();
      await expect(page.getByRole("tablist")).toHaveCSS(
        "border-bottom-color",
        await colorOf(page, "border"),
      );
      await expect(page.getByRole("tablist")).toHaveCSS(
        "border-bottom-width",
        "1px",
      );
    });

    test("hovered, a tab is in foreground", async ({ page }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "tabs/sections"));
      const other = tabOf(page, "Members");

      await other.hover();

      await expect(other).toHaveCSS("color", await colorOf(page, "foreground"));
    });

    test("Tab moves focus to the selected tab, and shows the ring inside its edge", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "tabs/sections"));
      const selected = tabOf(page, "General");

      await pressTab(page);

      await expect(selected).toBeFocused();
      await expect(selected).toHaveCSS("outline-style", "solid");
      await expect(selected).toHaveCSS("outline-width", "2px");
      await expect(selected).toHaveCSS("outline-offset", "-2px");
      await expect(selected).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
      await expect(selected).toHaveCSS("border-top-left-radius", "10px");
    });

    test("a column of tabs fails no rule of axe, and neither does a row", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "tabs/vertical"));

      expect(await violationsOf(page)).toStrictEqual([]);

      await open(page, addressOf(theme, scheme, "tabs/with-icons"));

      expect(await violationsOf(page)).toStrictEqual([]);
    });
  });
}

test.describe("what a screen reader meets", () => {
  test("a list of tabs named by its label, the selected tab, and its panel, named by that tab", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "sections");

    await expect(
      page.getByRole("tablist", { name: "Settings of the voice" }),
    ).toHaveAttribute("aria-orientation", "horizontal");
    await expect(tabOf(page, "General")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(tabOf(page, "Members")).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await expect(page.getByRole("tabpanel", { name: "General" })).toHaveText(
      "The name of the voice, its language and how fast it reads.",
    );
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
  });

  test("the tab that is selected from the first paint, as the server drew it", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "second");

    await expect(tabOf(page, "Thành viên")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(lineOf(page, "Thành viên")).toBeVisible();
    await expect(lineOf(page, "Chung")).toBeHidden();
    await expect(
      page.getByRole("tabpanel", { name: "Thành viên" }),
    ).toBeVisible();
  });
});

test.describe("by a press", () => {
  test("a tab is selected, its panel shows at once, and the line is under it", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "sections");

    await tabOf(page, "Members").click();

    await expect(tabOf(page, "Members")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(page.getByRole("tabpanel", { name: "Members" })).toHaveText(
      "Who may use this voice, and what each of them may do.",
    );
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    await expect(lineOf(page, "Members")).toBeVisible();
    await expect(lineOf(page, "General")).toBeHidden();
    expect(
      await page
        .getByRole("tabpanel", { name: "Members" })
        .evaluate((node: Element) => node.getAnimations().length),
    ).toBe(0);
  });

  test("a disabled tab is half as opaque, and takes no press", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "with-icons");
    const disabled = tabOf(page, "Notifications");

    await expect(disabled).toBeDisabled();
    await expect(disabled).toHaveCSS("opacity", "0.5");

    await disabled.click({ force: true });

    await expect(tabOf(page, "General")).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });
});

test.describe("by the keys", () => {
  test("the right arrow moves to the next tab and selects it, passes over a disabled tab, and goes from the last to the first", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "with-icons");
    await pressTab(page);

    await moveTo(page, "ArrowRight", "Members");
    await expect(page.getByRole("tabpanel", { name: "Members" })).toBeVisible();

    await moveTo(page, "ArrowRight", "General");

    await expect(tabOf(page, "Notifications")).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  test("the left arrow moves to the tab before and selects it, and goes from the first to the last", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "sections");
    await pressTab(page);

    await moveTo(page, "ArrowLeft", "Notifications");
    await moveTo(page, "ArrowLeft", "Members");

    await expect(page.getByRole("tabpanel", { name: "Members" })).toBeVisible();
  });

  test("End and Home move to the last tab and to the first, and select each", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "sections");
    await pressTab(page);

    await moveTo(page, "End", "Notifications");
    await moveTo(page, "Home", "General");

    await expect(page.getByRole("tabpanel", { name: "General" })).toBeVisible();
  });

  test("Tab moves from the row to a panel that holds no control, which shows the ring, and on", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "sections");
    const panel = page.getByRole("tabpanel", { name: "General" });
    await pressTab(page);

    await pressTab(page);

    await expect(panel).toBeFocused();
    await expect(panel).toHaveCSS("outline-style", "solid");
    await expect(panel).toHaveCSS("outline-offset", "2px");
    await expect(panel).toHaveCSS("outline-color", await colorOf(page, "ring"));
  });

  test("Tab moves from the row to the first control of a panel that holds one, and what was typed stays while another tab shows", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "with-field");
    const field = page.getByRole("textbox", { name: "Name" });
    await expect(
      page.getByRole("tabpanel", { name: "General" }),
    ).not.toHaveAttribute("tabindex");
    await pressTab(page);

    await pressTab(page);

    await expect(field).toBeFocused();

    await field.fill("Lan’s voice");
    await tabOf(page, "Members").click();
    await tabOf(page, "General").click();

    await expect(field).toHaveValue("Lan’s voice");
  });
});

test.describe("in a column", () => {
  test("the tabs stand one under the other, as wide as the longest, with a rule along the end edge, and the panel is beside them, 16 px away", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "vertical");
    const list = page.getByRole("tablist");
    const first = await boxOf(tabOf(page, "General"));
    const second = await boxOf(tabOf(page, "Members"));
    const longest = await boxOf(tabOf(page, "Notifications"));
    const column = await boxOf(list);
    const panel = await boxOf(page.getByRole("tabpanel"));

    await expect(list).toHaveAttribute("aria-orientation", "vertical");
    expect(second.top).toBe(first.bottom);
    expect([first.left, first.width]).toStrictEqual([
      longest.left,
      longest.width,
    ]);
    expect(column.width).toBe(longest.width + 1);
    await expect(list).toHaveCSS("border-inline-end-width", "1px");
    await expect(list).toHaveCSS("border-bottom-width", "0px");
    expect(panel.top).toBe(column.top);
    expect(panel.left).toBe(column.right + 16);
  });

  test("the line of the selected tab is at its end edge, as tall as the tab", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "vertical");
    const tab = await boxOf(tabOf(page, "General"));
    const line = await boxOf(lineOf(page, "General"));

    expect([line.top, line.bottom, line.right, line.width]).toStrictEqual([
      tab.top,
      tab.bottom,
      tab.right,
      2,
    ]);
  });

  test("the down and up arrows move and select, over a disabled tab and from end to end, and the left and right ones do nothing", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "vertical-stacked-accents");
    await pressTab(page);

    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowLeft");
    await moveTo(page, "ArrowDown", "DỄ ĐỌC");
    await moveTo(page, "ArrowDown", "Nâng cao");
    await moveTo(page, "ArrowDown", "ẤỄỖỰ ấễỗự");
    await moveTo(page, "ArrowUp", "Nâng cao");

    await expect(tabOf(page, "Tự động")).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });
});

test.describe("its measures", () => {
  test("a tab is 40 px tall, with 12 px at each side, in text of 14 px at weight 500, and its line is at its foot, as wide as the tab, on the rule of the row", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "sections");
    const selected = tabOf(page, "General");
    const tab = await boxOf(selected);
    const line = await boxOf(lineOf(page, "General"));
    const list = await boxOf(page.getByRole("tablist"));

    expect(tab.height).toBe(40);
    await expect(selected).toHaveCSS("padding-left", "12px");
    await expect(selected).toHaveCSS("font-size", "14px");
    await expect(selected).toHaveCSS("line-height", "20px");
    await expect(selected).toHaveCSS("font-weight", "500");
    await expect(selected).toHaveCSS("font-family", TYPEFACE);
    expect([line.left, line.right, line.bottom, line.height]).toStrictEqual([
      tab.left,
      tab.right,
      tab.bottom,
      2,
    ]);
    expect(list.bottom).toBe(tab.bottom + 1);
  });

  test("the panel starts 16 px under the row, and is as wide as the set", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "sections");
    const list = await boxOf(page.getByRole("tablist"));
    const box = await boxOf(page.getByRole("tabpanel"));

    expect(box.top).toBe(list.bottom + 16);
    expect([box.left, box.width]).toStrictEqual([list.left, list.width]);
  });

  test("an icon is 8 px before its word", async ({ page }: Fixtures) => {
    await openCase(page, "with-icons");

    await expect(tabOf(page, "General")).toHaveCSS("column-gap", "8px");
  });

  test("stacked accents are whole, in capitals too: a tab is as tall as any other, and cuts nothing", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "stacked-accents");
    const accents = tabOf(page, "ẤỄỖỰ ấễỗự");
    const stacked = await boxOf(accents);
    const capitals = await boxOf(tabOf(page, "DỄ ĐỌC"));

    expect([stacked.height, capitals.height]).toStrictEqual([40, 40]);
    await expect(accents).toHaveCSS("overflow", "visible");
    await expect(accents).toHaveCSS("line-height", "20px");
  });

  test("a tab is 44 px tall under a finger @coarse", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "sections");

    const tab = await boxOf(tabOf(page, "General"));

    expect(tab.height).toBe(44);
  });
});

test.describe("a row too long for its place", () => {
  test("scrolls sideways on one line with no bar drawn, and the page does not @coarse", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "many");
    const list = page.getByRole("tablist");
    const sizes = await list.evaluate((node: Element) => ({
      clientHeight: node.clientHeight,
      clientWidth: node.clientWidth,
      offsetHeight: node instanceof HTMLElement ? node.offsetHeight : 0,
      scrollWidth: node.scrollWidth,
    }));
    const first = await boxOf(tabOf(page, "General"));
    const last = await boxOf(tabOf(page, "Advanced"));

    expect(sizes.scrollWidth).toBeGreaterThan(sizes.clientWidth);
    // The row is as tall as a tab and its rule: no bar takes room in it.
    expect(sizes.offsetHeight).toBe(first.height + 1);
    expect(sizes.clientHeight).toBe(first.height);
    expect(last.top).toBe(first.top);
    await expect(list).toHaveCSS("scrollbar-width", "none");
    await expect(tabOf(page, "General")).toHaveCSS("white-space", "nowrap");
    expect(
      await page.evaluate(() => [
        document.documentElement.scrollWidth,
        document.documentElement.clientWidth,
      ]),
    ).toStrictEqual([320, 320]);
  });

  test("still scrolls inside its set, and the page does not, when the set is given no width in a row of its own @coarse", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "many");
    const list = page.getByRole("tablist");
    await list.evaluate((node: Element) => {
      const set = node.parentElement;
      set?.classList.remove("w-full", "max-w-md");
      set?.parentElement?.setAttribute("style", "display: flex");
    });

    expect(
      await list.evaluate((node: Element) => [
        node.scrollWidth > node.clientWidth,
        document.documentElement.scrollWidth,
      ]),
    ).toStrictEqual([true, 320]);
  });

  test("brings into view the tab that the keys move to", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 640, width: 320 });
    await openCase(page, "many");
    const list = page.getByRole("tablist");
    await pressTab(page);

    await moveTo(page, "End", "Advanced");

    const row = await boxOf(list);
    const last = await boxOf(tabOf(page, "Advanced"));
    // A row scrolls by whole pixels, and a tab is placed to a part of one.
    expect(last.right).toBeLessThan(row.right + 1);
    expect(last.left).toBeGreaterThanOrEqual(row.left);
  });
});

test.describe("in forced colors", () => {
  test("the line of the selected tab is drawn, and no other tab has one", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    await openCase(page, "sections");

    await expect(lineOf(page, "General")).toBeVisible();
    await expect(lineOf(page, "General")).toHaveCSS(
      "border-bottom-width",
      "2px",
    );
    await expect(lineOf(page, "Members")).toBeHidden();
    await expect(tabOf(page, "Members")).toHaveCSS("border-top-width", "0px");
    await expect(tabOf(page, "Members")).toHaveCSS(
      "border-bottom-width",
      "0px",
    );
  });
});

test.describe("with reduced motion", () => {
  test("a tab changes its color at once", async ({ page }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openCase(page, "sections");

    await expect(tabOf(page, "Members")).toHaveCSS(
      "transition-duration",
      NO_TIME,
    );
  });
});

test.describe("in a WebKit that has no scrollbar-width", () => {
  test("a row hides its bar by the bar's own element too", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "many");

    // Chromium draws by `scrollbar-width`, and still computes the style
    // of the element that an older WebKit draws the bar as.
    expect(await hidesBarElement(page.getByRole("tablist"))).toBe(true);
  });
});
