/**
 * The contract of CommandPalette, on the cases the site draws: what a
 * person and a screen reader meet, whatever binding drew it. A palette
 * covers the page, so each case draws a button, which a test presses to
 * open it.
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
  violationsOf,
} from "./site.ts";
import { forceColors, pressShiftTab, pressTab } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The window of the palette. */
function windowOf(page: Page): Locator {
  return page.locator("[data-scope='dialog'][data-part='content']");
}

/** The input of the palette. */
function inputOf(page: Page): Locator {
  return page.getByRole("combobox");
}

/** What scrolls in the palette. */
function bodyOf(page: Page): Locator {
  return page.locator("[data-part='body']");
}

/** How far the list is scrolled, in px. */
async function scrolledBy(page: Page): Promise<number> {
  const top = await bodyOf(page).evaluate((node: Element) => node.scrollTop);
  return top;
}

/** The item that shows as active. */
function activeOf(page: Page): Locator {
  return page.getByRole("option", { selected: true });
}

/** Opens the palette of the page at `address`, by the keyboard on the one button of it, so that it has the focus in every engine, and waits until it stands still with its input ready. */
async function openAt(page: Page, address: string): Promise<void> {
  await open(page, address);
  await page.getByRole("button").press("Enter");
  await standsStill(windowOf(page));
  await expect(inputOf(page)).toBeFocused();
}

/** Opens the palette of the case `name`, in jade and light. */
async function openCase(page: Page, name: string): Promise<void> {
  await openAt(page, addressOf("jade", "light", `command-palette/${name}`));
}

/** Has the window of the page take a second to leave, so that a test can act on it. */
async function leaveSlowly(page: Page): Promise<void> {
  await page.addStyleTag({
    content: "[data-state='closed'] { animation-duration: 1s !important; }",
  });
}

/** Each case, and what is typed in it before it is looked at. */
const CASES = [
  ["everything", ""],
  ["everything", "tao"],
  ["everything", "zzz"],
  ["loading", ""],
  ["loading-more", ""],
  ["stacked-accents", "en"],
] as const;

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    for (const [name, typed] of CASES) {
      test(`${name}, with “${typed}” typed, is a dialog named by its label, and no rule of axe fails`, async ({
        page,
      }: Fixtures) => {
        await openAt(page, addressOf(theme, scheme, `command-palette/${name}`));
        await inputOf(page).fill(typed);

        await expect(windowOf(page)).toHaveRole("dialog");
        await expect(windowOf(page)).toHaveAccessibleName("Tìm hoặc chạy lệnh");
        expect(await violationsOf(page)).toStrictEqual([]);
      });
    }

    test("its window is on popover with an edge in border, and its active item on accent with a ring in ring", async ({
      page,
    }: Fixtures) => {
      await openAt(
        page,
        addressOf(theme, scheme, "command-palette/everything"),
      );
      const active = activeOf(page);

      await expect(windowOf(page)).toHaveCSS(
        "background-color",
        await colorOf(page, "popover"),
      );
      await expect(windowOf(page)).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
      await expect(active).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await expect(active).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
    });
  });
}

test.describe("its size", () => {
  test("the window is 640 px wide with a corner of 20 px, near the top, where its input stays while the list grows and shrinks", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "everything");
    const window = windowOf(page);

    await expect(window).toHaveCSS("width", "640px");
    await expect(window).toHaveCSS("border-top-left-radius", "20px");

    const before = await window.boundingBox();
    const height = page.viewportSize()?.height ?? 0;

    expect(Math.abs((before?.y ?? 0) - height * 0.12)).toBeLessThan(1);

    await inputOf(page).fill("zzz");
    await expect(page.getByText("Không có lệnh nào khớp")).toBeVisible();
    const after = await window.boundingBox();

    expect(after?.y).toBe(before?.y);
    expect(after?.height).toBeLessThan(before?.height ?? 0);
  });

  test("an item is 40 px tall with a corner of 12 px, and the text of the input 16 px on a 28 px line", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "everything");

    await expect(activeOf(page)).toHaveCSS("height", "40px");
    await expect(activeOf(page)).toHaveCSS("border-top-left-radius", "12px");
    await expect(inputOf(page)).toHaveCSS("font-size", "16px");
    await expect(inputOf(page)).toHaveCSS("line-height", "28px");
  });

  test("on a phone the window is 16 px from each side, its items and its close button are 44 px, its keys are not shown, and it ends above the keyboard of the screen @coarse", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "long-list");
    const box = await windowOf(page).boundingBox();
    const screen = page.viewportSize();

    expect(box?.x).toBe(16);
    expect((box?.x ?? 0) + (box?.width ?? 0)).toBe((screen?.width ?? 0) - 16);
    expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThan(
      (screen?.height ?? 0) * 0.55,
    );
    await expect(activeOf(page)).toHaveCSS("height", "44px");
    await expect(page.getByRole("button", { name: "Đóng" })).toHaveCSS(
      "height",
      "44px",
    );

    await openCase(page, "everything");

    await expect(
      page.locator("[data-part='item-shortcut']").first(),
    ).toBeHidden();
  });
});

test.describe("its keys", () => {
  test("the arrows go through the items, over one that is disabled and round at the end, and keep the active one in sight", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "everything");

    await expect(activeOf(page)).toContainText("Tạo dự án mới");

    await page.keyboard.press("ArrowDown");
    await expect(activeOf(page)).toContainText("Mời người vào nhóm");

    await page.keyboard.press("ArrowDown");
    await expect(activeOf(page)).toContainText("Dự án");

    await openCase(page, "long-list");
    await page.keyboard.press("ArrowUp");

    await expect(activeOf(page)).toHaveText("Trang 30");
    await expect(activeOf(page)).toBeInViewport({ ratio: 1 });

    await page.keyboard.press("ArrowDown");

    await expect(activeOf(page)).toHaveText("Trang 1");
    await expect(activeOf(page)).toBeInViewport({ ratio: 1 });
  });

  test("back at its first item, the list shows the heading above it", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 300, width: 800 });
    await openCase(page, "everything");
    await page.keyboard.press("End");

    await expect
      .poll(async () => {
        const top = await scrolledBy(page);
        return top;
      })
      .toBeGreaterThan(0);

    await page.keyboard.press("Home");

    await expect
      .poll(async () => {
        const top = await scrolledBy(page);
        return top;
      })
      .toBe(0);
  });

  test("Tab goes from the input to the button that closes and back, and Enter there closes it and runs nothing", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "commands");
    const close = page.getByRole("button", { name: "Close" });

    await pressTab(page);
    await expect(close).toBeFocused();

    await pressTab(page);
    await expect(inputOf(page)).toBeFocused();

    await pressShiftTab(page);
    await expect(close).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(windowOf(page)).toHaveCount(0);
    await expect(page.locator("output")).toBeEmpty();
  });

  test("Escape closes it and gives the focus back, and it opens again with nothing typed", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "commands");
    await page.keyboard.type("dark");
    await page.keyboard.press("Escape");

    await expect(windowOf(page)).toHaveCount(0);

    const opener = page.getByRole("button", { name: "Run a command" });
    await expect(opener).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(inputOf(page)).toBeFocused();
    await expect(inputOf(page)).toHaveValue("");
    await expect(page.locator("output")).toBeEmpty();
  });
});

test.describe("while it leaves the page", () => {
  test("opened again, it has nothing typed", async ({ page }: Fixtures) => {
    await openCase(page, "commands");
    await leaveSlowly(page);
    await page.keyboard.type("dark");
    await page.keyboard.press("Escape");

    await expect(windowOf(page)).toHaveAttribute("data-state", "closed");
    await expect(inputOf(page)).toHaveValue("dark");

    const opener = page.getByRole("button", { name: "Run a command" });
    await expect(opener).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(windowOf(page)).toHaveAttribute("data-state", "open");
    await expect(inputOf(page)).toHaveValue("");
  });

  test("a second press on a link that was pressed does nothing", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "links");
    await leaveSlowly(page);
    await page.getByRole("option", { name: "Billing" }).click();
    await expect(page).toHaveURL(/#billing$/u);
    await page.evaluate(() => {
      const other = document.querySelector<HTMLElement>("[href='#members']");
      other?.click();
    });

    await expect(windowOf(page)).toHaveCount(0);
    await expect(page).toHaveURL(/#billing$/u);
  });
});

test.describe("what a person types", () => {
  test("finds a command without its marks, marks it in the label, and Enter right after the last letter runs it", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "everything");
    await page.keyboard.type("moi nguoi");

    await expect(page.getByRole("option")).toHaveCount(1);
    await expect(page.locator("mark")).toHaveText(["Mời", "người"]);

    await openCase(page, "commands");
    await page.keyboard.type("theme");
    await page.keyboard.press("Enter");

    await expect(windowOf(page)).toHaveCount(0);
    await expect(page.locator("output")).toHaveText("Dark mode is on");
  });

  test("on a server, shows that it searches, then what was found, the first of which is active", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "from-a-server");
    await page.keyboard.type("spring");

    await expect(page.locator("[data-part='empty']")).toHaveText("Searching…");
    await expect(page.getByRole("option")).toHaveText([
      "Budget for the spring",
      "Spring retrospective",
    ]);
    await expect(activeOf(page)).toHaveText("Budget for the spring");
  });
});

test.describe("a press", () => {
  test("on an item runs it, on one that is disabled does nothing, and on what dims the page closes it", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "commands");
    await page
      .getByRole("option", { name: "Invite a person" })
      .click({ force: true });

    await expect(windowOf(page)).toBeVisible();

    await page.getByRole("option", { name: "Import a file" }).click();

    await expect(windowOf(page)).toHaveCount(0);
    await expect(page.locator("output")).toHaveText("File imported");

    await page.getByRole("button").click();
    await standsStill(windowOf(page));
    await page.mouse.click(5, 400);

    await expect(windowOf(page)).toHaveCount(0);
  });

  test("on a link follows it, and with Command or Control held opens it in another tab and leaves the palette open", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "links");
    const opened = page.context().waitForEvent("page");
    await page
      .getByRole("option", { name: "Customers" })
      .click({ modifiers: ["ControlOrMeta"] });
    const other = await opened;
    await other.waitForURL(/#customers$/u);
    await other.close();

    await expect(windowOf(page)).toBeVisible();

    await page.getByRole("option", { name: "Billing" }).click();

    await expect(page).toHaveURL(/#billing$/u);
    await expect(windowOf(page)).toHaveCount(0);
  });
});

test.describe("a command that opens a dialog", () => {
  test("gives it the focus, which goes back to the button that opened the palette when the dialog closes", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "opens-a-dialog");
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("alertdialog");
    await standsStill(dialog);

    await expect(page.getByRole("button", { name: "Keep it" })).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(dialog).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Run a command" }),
    ).toBeFocused();
  });
});

test.describe("what else it must meet", () => {
  test("in forced colors, its window and its active item are drawn by lines", async ({
    page,
  }: Fixtures) => {
    await forceColors(page);
    await openCase(page, "everything");

    await expect(windowOf(page)).toHaveCSS("border-top-style", "solid");
    await expect(activeOf(page)).toHaveCSS("outline-style", "solid");
  });

  test("a pointer that leaves the list leaves the last item active, so that Enter has one", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "commands");
    await page.getByRole("option", { name: "Import a file" }).hover();

    await expect(activeOf(page)).toContainText("Import a file");

    await inputOf(page).hover();

    await expect(activeOf(page)).toContainText("Import a file");
  });

  test("leaves the page once closed", async ({ page }: Fixtures) => {
    await openCase(page, "commands");

    await expect(drawnInBody(page)).not.toHaveCount(1);

    await page.keyboard.press("Escape");

    await expect(drawnInBody(page)).toHaveCount(1);
  });
});
