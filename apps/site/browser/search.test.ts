/**
 * The search of the site: the library's command palette over the pages and
 * their headings, which a button and a shortcut open. What every palette
 * does is in `command-palette.test.ts`.
 */
import type { Locator, Page, Route } from "@playwright/test";
import { open, standsStill, test, violationsOf } from "./site.ts";
import { docOf } from "./pages.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** What a test reads of the search, once it is open. */
interface Search {
  readonly dialog: Locator;
  /** The field, which keeps the focus. */
  readonly field: Locator;
  /** The results, in their order. */
  readonly options: Locator;
}

/** The parts of the search on the page. */
function searchOf(page: Page): Search {
  const dialog = page.getByRole("dialog", { name: "Search the docs" });
  return {
    dialog,
    field: dialog.getByRole("combobox", { name: "Search the docs" }),
    options: dialog
      .getByRole("listbox", { name: "Search the docs" })
      .getByRole("option"),
  };
}

/** Opens the search by its shortcut, and waits until it stands still with its pages listed. */
async function openByKey(page: Page): Promise<Search> {
  await page.keyboard.press("ControlOrMeta+k");
  const search = searchOf(page);
  await standsStill(search.dialog);
  await expect(search.options).not.toHaveCount(0);
  return search;
}

/** The words of the result that the field says the arrows are on: the one it names, by its id. */
async function activeOn(page: Page): Promise<string | null> {
  const { dialog, field } = searchOf(page);
  const id = await field.getAttribute("aria-activedescendant");
  const words = await dialog.locator(`[id="${id ?? ""}"]`).textContent();
  return words;
}

test.describe("the search", () => {
  test("opens by its shortcut with the focus in its field, lists every page while nothing is typed, and fails no rule of axe", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "start/introduction"));

    const search = await openByKey(page);

    await expect(search.field).toBeFocused();
    await expect(search.field).toHaveAttribute("aria-expanded", "true");
    await expect(search.field).toHaveAttribute("aria-autocomplete", "list");
    await expect(search.options.first()).toHaveText(/^Introduction/u);
    await expect(search.dialog.getByText(/^\d\d results$/u)).toBeVisible();
    await expect(
      search.dialog.getByRole("group", { name: "Actions" }).getByRole("option"),
    ).toHaveText([
      "Button",
      "IconButton",
      "CopyButton",
      "SplitButton",
      "ToggleButton",
      "Toolbar",
    ]);
    expect(await search.field.getAttribute("aria-controls")).toBe(
      await search.dialog.getByRole("listbox").getAttribute("id"),
    );
    expect(await violationsOf(page)).toStrictEqual([]);
  });

  test("finds what is typed among the pages and their headings, the arrows move through what it found, around its ends, and Enter opens the result they are on", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "start/introduction"));
    const search = await openByKey(page);

    await page.keyboard.type("toggle");

    await expect(search.options.first()).toHaveText(/^ToggleButton/u);
    await expect(search.options.first()).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(await activeOn(page)).toMatch(/^ToggleButton/u);
    await expect(search.options.nth(1)).toHaveAttribute(
      "aria-selected",
      "false",
    );

    await page.keyboard.press("ArrowDown");

    await expect(search.field).toBeFocused();
    await expect(search.options.nth(1)).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(search.options.first()).toHaveAttribute(
      "aria-selected",
      "false",
    );
    expect(await activeOn(page)).toBe(
      await search.options.nth(1).textContent(),
    );

    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowUp");

    await expect(search.options.last()).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(search.options.last()).toBeInViewport();

    await page.keyboard.press("ArrowDown");

    await expect(search.options.first()).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/jade\/docs\/components\/toggle-button$/u);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "ToggleButton",
    );
    await expect(search.dialog).toHaveCount(0);
  });

  test("leads to a heading of a page, in the theme of the page a person is on", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("violet", "start/introduction"));
    const search = await openByKey(page);

    await page.keyboard.type("vietnamese");
    const heading = search.options.filter({
      hasText: /^Vietnamese\s*Language$/u,
    });

    await expect(heading).toHaveAttribute(
      "href",
      "/violet/docs/foundations/language#vietnamese",
    );

    await heading.click();

    await expect(page).toHaveURL(
      /\/violet\/docs\/foundations\/language#vietnamese$/u,
    );
    await expect(
      page.getByRole("heading", { exact: true, name: "Vietnamese" }),
    ).toBeInViewport();
    await expect(search.dialog).toHaveCount(0);
  });

  test("leads to a heading of the page a person is on, in the view that holds it", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/tabs"));
    const search = await openByKey(page);

    await page.keyboard.type("colors tabs");

    await expect(search.options).toHaveText([/^Colors\s*Tabs$/u]);

    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/jade\/docs\/components\/tabs#colors$/u);
    await expect(
      page.getByRole("tab", { exact: true, name: "Spec" }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("heading", { exact: true, name: "Colors" }),
    ).toBeInViewport();
  });

  for (const [asked, found] of [
    ["modal", /^Dialog/u],
    ["dropdown", /^Select/u],
    ["autocomplete", /^Combobox/u],
    ["drawer", /^Sheet/u],
    ["nextjs", /^Installation/u],
  ] as const) {
    test(`finds a page by another name that it says first: ${asked}`, async ({
      page,
    }: Fixtures) => {
      await open(page, docOf("jade", "start/introduction"));
      const search = await openByKey(page);

      await page.keyboard.type(asked);

      await expect(search.options.filter({ hasText: found })).not.toHaveCount(
        0,
      );
    });
  }

  test("finds a word without its accents, and says so when nothing holds what was typed", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "start/introduction"));
    const search = await openByKey(page);

    await page.keyboard.type("BÚTTON");

    await expect(search.options.first()).toHaveText(/^Button/u);

    await search.field.fill("zzzz");

    await expect(search.options).toHaveCount(0);
    await expect(search.dialog).toContainText(
      "No page or heading holds “zzzz”.",
    );
    await expect(search.dialog.getByText("0 results")).toBeVisible();
    await expect(search.field).toHaveAttribute("aria-expanded", "false");
    await expect(search.field).not.toHaveAttribute("aria-activedescendant");
    expect(await violationsOf(page)).toStrictEqual([]);

    await page.keyboard.press("Enter");

    await expect(search.dialog).toBeVisible();
    await expect(page).toHaveURL(/\/jade\/docs\/start\/introduction$/u);
  });

  test("closes by Escape, and gives the focus back to what had it: its button, or what the shortcut was pressed on", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "start/introduction"));
    const button = page.getByRole("button", { exact: true, name: "Search" });
    const search = searchOf(page);

    // By the keyboard, so that the button has the focus in every engine:
    // Safari on a Mac gives a button that the pointer presses none.
    await button.press("Enter");
    await standsStill(search.dialog);

    await expect(search.field).toBeFocused();

    await page.keyboard.type("button");
    await page.keyboard.press("Escape");

    await expect(search.dialog).toHaveCount(0);
    await expect(button).toBeFocused();
    await expect(page).toHaveURL(/\/jade\/docs\/start\/introduction$/u);

    const link = page
      .getByRole("navigation", { exact: true, name: "Pages" })
      .getByRole("link", { exact: true, name: "Installation" });
    await link.focus();
    await openByKey(page);

    // What was typed before is not kept.
    await expect(search.field).toHaveValue("");

    await page.keyboard.press("Escape");

    await expect(search.dialog).toHaveCount(0);
    await expect(link).toBeFocused();
  });

  test("on a phone opens by a button of its icon, as tall as a finger, and fits the screen @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "start/introduction"));
    const button = page.getByRole("button", { exact: true, name: "Search" });

    const box = await button.boundingBox();

    expect([box?.width, box?.height]).toStrictEqual([44, 44]);

    await button.click();
    const search = searchOf(page);
    await standsStill(search.dialog);
    await expect(search.options).not.toHaveCount(0);

    const widths = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.clientWidth,
    ]);

    expect(widths).toStrictEqual([320, 320]);
    const option = await search.options.first().boundingBox();

    expect(option?.height).toBeGreaterThanOrEqual(44);
    expect(await violationsOf(page)).toStrictEqual([]);
  });
});

test.describe("the search without its index", () => {
  // The browser itself logs that the index did not arrive.
  test.use({ expected: ["Failed to load resource"] });

  test("says that its index did not load, and asks for it again the next time it is opened", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "start/introduction"));
    await page.route("**/search.json", async (route: Pick<Route, "abort">) => {
      await route.abort();
    });
    await page.keyboard.press("ControlOrMeta+k");
    const search = searchOf(page);

    await expect(search.dialog).toContainText("The search did not load.");

    await page.unroute("**/search.json");
    await page.keyboard.press("Escape");

    await expect(search.dialog).toHaveCount(0);

    await openByKey(page);

    await expect(search.options.first()).toHaveText(/^Introduction/u);
  });
});
