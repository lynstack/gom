/**
 * The set of icons, as the page of the icons draws it: what only a
 * browser knows of a shape, its color and the room it takes.
 */
import type { Locator, Page } from "@playwright/test";
import {
  colorOf,
  hasAppeared,
  open,
  overflowOf,
  test,
  violationsOf,
} from "./site.ts";
import {
  copiedOn,
  docOf,
  letReadTheClipboard,
  refuseTheClipboard,
  saidOn,
} from "./pages.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** How many icons the set has. */
const COUNT = 52;

/** The page of the icons. */
const PAGE = "guides/icons";

/** The set on the page of the icons. */
function setOf(page: Page): Locator {
  return page.locator("[data-icon-set]");
}

/** The tiles that are in sight, each a button that copies the import of its icon. */
function tilesOn(page: Page): Locator {
  return setOf(page).getByRole("button", { name: /^Copy the import of/u });
}

/** The field that filters the icons. */
function filterOf(page: Page): Locator {
  return page.getByRole("searchbox", { name: "Filter icons" });
}

/** The tile of the icon `name`. */
function tileOf(page: Page, name: string): Locator {
  return tilesOn(page).filter({ has: page.getByText(name, { exact: true }) });
}

for (const scheme of ["light", "dark"] as const) {
  test(`in ${scheme}, the page draws every icon at 24 px, in the color of the text, beside its name and what it stands for, and fails no rule of axe`, async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", PAGE, scheme));
    const icons = setOf(page).locator("svg.size-6");

    await expect(icons).toHaveCount(COUNT);
    await expect(tilesOn(page)).toHaveCount(COUNT);
    await expect(icons.first()).toHaveCSS("width", "24px");
    await expect(icons.first()).toHaveCSS("height", "24px");
    await expect(icons.first()).toHaveCSS(
      "stroke",
      await colorOf(page, "foreground"),
    );
    await expect(tileOf(page, "chevron-down")).toContainText(
      "More opens under it.",
    );
    expect(await violationsOf(page)).toStrictEqual([]);
  });
}

test("the line of every icon stays inside its grid, with a pixel to spare at each edge", async ({
  page,
}: Fixtures) => {
  await open(page, docOf("jade", PAGE));
  const out = await setOf(page)
    .locator("li")
    .evaluateAll((tiles: readonly Element[]) =>
      tiles.flatMap((tile: Element) => {
        const svg = tile.querySelector("svg");
        const box = svg?.getBBox();
        // The box of a shape is that of its middle line: half of the
        // line, 1, stands out of it.
        return box !== undefined &&
          box.x >= 2 &&
          box.y >= 2 &&
          box.x + box.width <= 22 &&
          box.y + box.height <= 22
          ? []
          : [`${tile.textContent}: ${JSON.stringify(box)}`];
      }),
    );

  expect(out).toStrictEqual([]);
});

test("the icons stand under the heading of what each is for, and the page does not list them a second time", async ({
  page,
}: Fixtures) => {
  await open(page, docOf("jade", PAGE));

  await expect(setOf(page).getByRole("heading", { level: 3 })).toHaveText([
    /^Actions\s*13$/u,
    /^Menus and navigation\s*5$/u,
    /^Status\s*8$/u,
    /^Text editing\s*16$/u,
    /^Files and sharing\s*6$/u,
    /^Device and display\s*4$/u,
  ]);
  await expect(page.getByRole("columnheader", { name: "Path" })).toHaveCount(0);
});

test.describe("the filter of the icons", () => {
  test("finds an icon by its name, by what it stands for and by another word for it, in any order", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", PAGE));

    await filterOf(page).fill("chevron");
    await expect(tilesOn(page)).toHaveCount(2);
    await expect
      .poll(async () => {
        const said = await saidOn(page);
        return said;
      })
      .toContain("2 icons");

    await filterOf(page).fill("DOWN chevron");
    await expect(tilesOn(page)).toHaveCount(1);
    await expect(tileOf(page, "chevron-down")).toBeVisible();

    await filterOf(page).fill("delete");
    await expect(tileOf(page, "trash")).toBeVisible();

    // No name of an icon and no line of the page's table holds the word.
    await filterOf(page).fill("warning");
    await expect(tilesOn(page)).toHaveCount(1);
    await expect(tileOf(page, "alert")).toBeVisible();
    await expect(setOf(page).locator("[data-count]")).toHaveText("1 icon");
    await expect(setOf(page).getByRole("heading")).toHaveText([/^Status/u]);
  });

  test("says when nothing matches, and gives the way back to every icon", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("violet", PAGE, "dark"));

    await filterOf(page).fill("giraffe");
    await expect(setOf(page)).toContainText("No icon matches “giraffe”");

    await page.getByRole("button", { name: "Clear the filter" }).click();
    await expect(tilesOn(page)).toHaveCount(COUNT);
  });
});

test.describe("the tile of an icon", () => {
  test("copies the line that imports it, by the keyboard, and says so", async ({
    page,
  }: Fixtures) => {
    await letReadTheClipboard(page);
    await open(page, docOf("jade", PAGE));
    const tile = tileOf(page, "chevron-down");

    await tile.press("Enter");

    await expect(tile.locator("[data-copied]")).toBeVisible();
    expect(await copiedOn(page)).toBe(
      'import { ChevronDownIcon } from "@lynstack/gom-react/icons/chevron-down";',
    );
    await expect
      .poll(async () => {
        const said = await saidOn(page);
        return said.at(-1);
      })
      .toBe("Copied the import of ChevronDownIcon");
  });

  test("says when the browser refuses to copy", async ({ page }: Fixtures) => {
    await page.addInitScript(refuseTheClipboard);
    await open(page, docOf("jade", PAGE));

    await tileOf(page, "copy").press("Enter");

    await expect(
      page.getByText("Couldn’t copy", { exact: true }),
    ).toBeVisible();
    await hasAppeared(page);
    await expect(setOf(page).locator("[data-copied]")).toHaveCount(0);
  });

  test("breaks no name in its middle, and fits a phone @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", PAGE));

    expect(await overflowOf(page.locator("html"))).toBe(0);
    const heights = await setOf(page)
      .locator("[data-name]")
      .evaluateAll((names: readonly Element[]) =>
        names.map((name: Element) => name.getBoundingClientRect().height),
      );
    expect(heights).toHaveLength(COUNT);
    expect(new Set(heights)).toStrictEqual(new Set([20]));
  });
});
