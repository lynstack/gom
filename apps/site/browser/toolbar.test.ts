/**
 * The contract of Toolbar, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  colorOf,
  open,
  standsStill,
  test,
  violationsOf,
} from "./site.ts";
import { hidesBarElement, pressShiftTab, pressTab } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Each size of tool: its case, the name of its toolbar, and how tall the row is. */
const SIZES = [
  ["toolbar/xs", "Định dạng, cỡ nhỏ nhất", 28],
  ["toolbar/sm", "Định dạng, cỡ nhỏ", 32],
  ["toolbar/md", "Định dạng", 40],
] as const;

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** A box on the screen, each side in px from the screen's corner. */
interface Box {
  readonly bottom: number;
  readonly left: number;
  readonly right: number;
  readonly top: number;
}

/** The box of what `locator` finds. */
async function boxOf(locator: Readonly<Locator>): Promise<Box> {
  const box = await locator.evaluate((node: Element) => {
    const { bottom, left, right, top } = node.getBoundingClientRect();
    return { bottom, left, right, top };
  });
  return box;
}

/** The tool named `name`. */
function tool(page: Page, name: string): Locator {
  return page.getByRole("button", { exact: true, name });
}

/** The tooltip that shows a tool's name, as the page has it. */
function tooltipOf(page: Page): Locator {
  return page.locator("[role='tooltip']");
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("is a toolbar named by its label, with no fill and no edge, and a line in border between two sets", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "toolbar/sm"));
      const row = page.getByRole("toolbar", { name: "Định dạng, cỡ nhỏ" });
      const line = page.getByRole("separator").first();

      await expect(row).toHaveCSS("background-color", TRANSPARENT);
      await expect(row).toHaveCSS("border-top-width", "0px");
      await expect(line).toHaveAttribute("aria-orientation", "vertical");
      await expect(line).toHaveCSS(
        "border-left-color",
        await colorOf(page, "border"),
      );
      expect(await violationsOf(page)).toStrictEqual([]);
    });
  });
}

test.describe("its measures", () => {
  for (const [address, name, height] of SIZES) {
    test(`${address} is a row ${height} px tall, its tools 4 px apart`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const row = await boxOf(page.getByRole("toolbar", { name }));
      const undo = await boxOf(tool(page, "Hoàn tác"));
      const redo = await boxOf(tool(page, "Làm lại"));

      expect(row.bottom - row.top).toBe(height);
      expect(redo.left - undo.right).toBe(4);
      expect(undo.left).toBe(row.left);
    });
  }

  test("the line between two sets is 1 px wide and 20 px tall, in the middle, 8 px from each tool", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    const line = page.getByRole("separator").first();
    const box = await boxOf(line);
    const redo = await boxOf(tool(page, "Làm lại"));
    const bold = await boxOf(tool(page, "Chữ đậm"));

    await expect(line).toHaveCSS("border-left-width", "1px");
    await expect(line).toHaveCSS("border-top-width", "0px");
    expect(box.right - box.left).toBe(1);
    expect(box.bottom - box.top).toBe(20);
    expect(box.top - redo.top).toBe(redo.bottom - box.bottom);
    expect([box.left - redo.right, bold.left - box.right]).toStrictEqual([
      8, 8,
    ]);
  });

  test("the line is drawn in forced colors, as an edge is", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    const line = page.getByRole("separator").first();

    await expect(line).toHaveCSS("border-left-width", "1px");
    await expect(line).not.toHaveCSS("border-left-color", TRANSPARENT);
  });

  test("in a place too narrow, the tools go on in lines 4 px apart, and none is cut", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/wrapped"));
    const row = page.getByRole("toolbar");
    const box = await boxOf(row);
    const first = await boxOf(tool(page, "Hoàn tác"));
    const last = await boxOf(tool(page, "Danh sách"));
    const widths = await row.evaluate((node: Element) => [
      node.scrollWidth,
      node.clientWidth,
    ]);

    expect(box.right - box.left).toBe(160);
    expect(widths[0]).toBe(widths[1]);
    expect(last.top).toBeGreaterThan(first.bottom);
    expect((last.top - first.top) % (32 + 4)).toBe(0);
    expect(last.right).toBeLessThanOrEqual(box.right);
  });

  test("with scroll, is one line that scrolls sideways with no bar, 4 px around its tools", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/scroll"));
    const row = page.getByRole("toolbar");
    const box = await boxOf(row);
    const first = await boxOf(tool(page, "Hoàn tác"));
    const widths = await row.evaluate((node: Element) => [
      node.scrollWidth,
      node.clientWidth,
    ]);

    expect(box.bottom - box.top).toBe(32 + 4 + 4);
    expect(widths[0]).toBeGreaterThan(widths[1] ?? 0);
    expect([first.left - box.left, first.top - box.top]).toStrictEqual([4, 4]);
    await expect(row).toHaveCSS("scrollbar-width", "none");
    // A Safari before 18.2 lacks that property, and hides the bar by
    // WebKit's own pseudo-element.
    expect(await hidesBarElement(row)).toBe(true);
    await expect(row).toHaveCSS("overflow-x", "auto");
  });

  test("with scroll, the arrows reach a tool out of sight, and the row scrolls to it with its ring whole", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/scroll"));
    const row = page.getByRole("toolbar");
    const last = tool(page, "Danh sách");
    await pressTab(page);

    await page.keyboard.press("End");

    await expect(last).toBeFocused();
    const box = await boxOf(row);
    const reached = await boxOf(last);
    expect(reached.right).toBeLessThanOrEqual(box.right - 4);
    expect(reached.left).toBeGreaterThanOrEqual(box.left + 4);
  });

  test("with scroll, no word of a tool wraps and no tool gives up its width", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/stacked-accents"));
    const word = tool(page, "Ễnh ương");
    const free = await boxOf(word);
    await page.getByRole("toolbar").evaluate((node: Element) => {
      node.setAttribute("style", "width: 120px");
    });
    const held = await boxOf(word);

    expect(held.bottom - held.top).toBe(32);
    expect(held.right - held.left).toBe(free.right - free.left);
    await expect(word).toHaveCSS("white-space", "nowrap");
  });

  test("under a finger each tool is 44 px, still 4 px apart, and the page does not scroll sideways @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    const undo = await boxOf(tool(page, "Hoàn tác"));
    const redo = await boxOf(tool(page, "Làm lại"));
    const wide = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );

    expect([undo.right - undo.left, undo.bottom - undo.top]).toStrictEqual([
      44, 44,
    ]);
    expect(redo.left - undo.right).toBe(4);
    expect(wide).toBeLessThanOrEqual(320);
  });
});

test.describe("by the keyboard", () => {
  test("Tab stops at its first tool, whose name shows, and the next Tab leaves the row", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    const row = page.getByRole("toolbar");

    await pressTab(page);

    await expect(tool(page, "Hoàn tác")).toBeFocused();
    await expect(tooltipOf(page)).toHaveText("Hoàn tác");

    await pressTab(page);

    await expect(row.locator(":focus")).toHaveCount(0);
  });

  test("the arrows move the focus from one tool to the next, over the lines, and around the ends of the row", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    await pressTab(page);

    await page.keyboard.press("ArrowRight");

    await expect(tool(page, "Làm lại")).toBeFocused();

    await page.keyboard.press("ArrowRight");

    await expect(tool(page, "Chữ đậm")).toBeFocused();

    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");

    await expect(tool(page, "Danh sách")).toBeFocused();

    await page.keyboard.press("ArrowRight");

    await expect(tool(page, "Hoàn tác")).toBeFocused();
  });

  test("the name of the tool that the arrows move to shows in its tooltip", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    await pressTab(page);
    await standsStill(tooltipOf(page));

    await page.keyboard.press("ArrowRight");

    await expect(tooltipOf(page).filter({ hasText: "Làm lại" })).toBeVisible();
    await expect(tool(page, "Làm lại")).toHaveCSS("outline-width", "2px");
  });

  test("Home and End move to the first tool and to the last", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    await pressTab(page);

    await page.keyboard.press("End");

    await expect(tool(page, "Danh sách")).toBeFocused();

    await page.keyboard.press("Home");

    await expect(tool(page, "Hoàn tác")).toBeFocused();
  });

  test("Tab comes back to the tool that had the focus last", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    await pressTab(page);
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");

    await pressTab(page);
    await pressShiftTab(page);

    await expect(tool(page, "Chữ đậm")).toBeFocused();
    await expect(tool(page, "Chữ đậm")).toHaveAttribute("tabindex", "0");
    await expect(tool(page, "Hoàn tác")).toHaveAttribute("tabindex", "-1");
  });

  test("a tool that is disabled is passed", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/with-disabled"));
    await pressTab(page);

    await page.keyboard.press("ArrowRight");

    await expect(tool(page, "Chữ đậm")).toBeFocused();
    await expect(tool(page, "Làm lại")).toBeDisabled();
  });

  test("a tool that a style hides is passed", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    await tool(page, "Làm lại").evaluate((node: Element) => {
      node.setAttribute("style", "display: none");
    });
    await pressTab(page);

    await page.keyboard.press("ArrowRight");

    await expect(tool(page, "Chữ đậm")).toBeFocused();
  });

  test("a tool that a width of what holds the row hides is passed, and Tab stops at the next: the row is not passed", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    await page.addStyleTag({
      content:
        "main { container-type: inline-size } @container (width < 200px) { [role='toolbar'] > :first-child { display: none } }",
    });

    await page.evaluate(() => {
      document.querySelector("main")?.setAttribute("style", "width: 180px");
    });

    await expect(tool(page, "Hoàn tác")).toBeHidden();
    await expect(tool(page, "Làm lại")).toHaveAttribute("tabindex", "0");

    await pressTab(page);

    await expect(tool(page, "Làm lại")).toBeFocused();
  });

  test("with scroll, the name of a tool that the focus scrolls the row back to stays, though the row scrolled", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 640, width: 360 });
    await open(page, addressOf("jade", "light", "toolbar/scrolled"));
    const row = page.getByRole("toolbar");
    await row.evaluate((node: Element) => {
      node.addEventListener("scroll", () => {
        document.body.dataset["scrolls"] = `${node.scrollLeft}`;
      });
    });
    await pressTab(page);
    await page.keyboard.press("End");
    await expect(tool(page, "H6")).toBeFocused();
    await expect(page.locator("body")).not.toHaveAttribute("data-scrolls", "0");

    await page.keyboard.press("Home");

    await expect(page.locator("body")).toHaveAttribute("data-scrolls", "0");
    await expect(tool(page, "Heading")).toBeFocused();
    await standsStill(tooltipOf(page));
    await expect(tooltipOf(page)).toHaveText("Heading");
    await expect(tooltipOf(page)).toHaveAttribute("data-state", "open");
  });

  test("where the text runs from right to left, the left arrow is the one to the next tool", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    await page.evaluate(() => {
      document.documentElement.setAttribute("dir", "rtl");
    });
    await pressTab(page);

    await page.keyboard.press("ArrowLeft");

    await expect(tool(page, "Làm lại")).toBeFocused();

    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");

    await expect(tool(page, "Danh sách")).toBeFocused();
  });

  test("a key pressed with Shift or Control moves nothing", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/sm"));
    await pressTab(page);

    await page.keyboard.press("Shift+ArrowRight");
    await page.keyboard.press("Control+ArrowRight");

    await expect(tool(page, "Hoàn tác")).toBeFocused();
  });
});

test.describe("as its tools change", () => {
  test("a tool that is disabled by its own press hands the focus to the next that can take it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/formatting"));
    await pressTab(page);
    await expect(tool(page, "Undo")).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(tool(page, "Undo")).toBeDisabled();
    await expect(tool(page, "Redo")).toBeFocused();
    await expect(tooltipOf(page).filter({ hasText: "Redo" })).toBeVisible();

    await page.keyboard.press("Enter");

    await expect(tool(page, "Redo")).toBeDisabled();
    await expect(tool(page, "Bold")).toBeFocused();
  });

  test("a press by the pointer that disables a tool leaves the keyboard in the row", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/formatting"));

    await tool(page, "Undo").click();

    await expect(tool(page, "Redo")).toBeFocused();

    await page.keyboard.press("ArrowRight");

    await expect(tool(page, "Bold")).toBeFocused();
  });

  test("a toggle button in the row is turned on by Space, and keeps the focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/formatting"));
    await pressTab(page);
    await page.keyboard.press("End");

    await page.keyboard.press("Space");

    await expect(tool(page, "Italic")).toHaveAttribute("aria-pressed", "true");
    await expect(tool(page, "Italic")).toBeFocused();
  });
});

test.describe("with the button of a menu", () => {
  test("the arrows reach the button, the arrow down opens its menu, and Escape gives the button the focus back", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/with-menu"));
    const button = tool(page, "Cấp tiêu đề");
    await pressTab(page);

    await page.keyboard.press("ArrowRight");

    await expect(button).toBeFocused();

    await page.keyboard.press("ArrowDown");
    const menu = page.getByRole("menu", { name: "Cấp tiêu đề" });
    await standsStill(menu);

    await expect(button).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");

    await expect(menu).toHaveCount(0);
    await expect(button).toBeFocused();

    await page.keyboard.press("ArrowRight");

    await expect(tool(page, "Chữ đậm")).toBeFocused();
  });

  test("while its menu is open, the arrows are the menu's, and the button is the stop of Tab once it closes", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toolbar/with-menu"));
    const button = tool(page, "Cấp tiêu đề");
    await button.click();
    const menu = page.getByRole("menu", { name: "Cấp tiêu đề" });
    await standsStill(menu);

    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("End");

    await expect(menu).toBeVisible();
    await expect(tool(page, "Chữ đậm")).not.toBeFocused();

    await page.keyboard.press("Escape");

    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute("tabindex", "0");
    await expect(tool(page, "Hoàn tác")).toHaveAttribute("tabindex", "-1");
  });
});
