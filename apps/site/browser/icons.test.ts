/**
 * The set of icons, as the page of the icons draws it: what only a
 * browser knows of a shape, its color and the room it takes.
 */
import type { Locator, Page } from "@playwright/test";
import { colorOf, open, test } from "./site.ts";
import { docOf } from "./pages.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** How many icons the set has. */
const COUNT = 52;

/** The set on the page of the icons. */
function setOf(page: Page): Locator {
  return page.getByRole("list", { name: "Every icon" });
}

for (const scheme of ["light", "dark"] as const) {
  test(`in ${scheme}, the page draws every icon at 24 px, in the color of the text, over its name`, async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "guides/icons", scheme));
    const icons = setOf(page).locator("svg");

    await expect(icons).toHaveCount(COUNT);
    await expect(setOf(page).getByRole("listitem")).toHaveCount(COUNT);
    await expect(icons.first()).toHaveCSS("width", "24px");
    await expect(icons.first()).toHaveCSS("height", "24px");
    await expect(icons.first()).toHaveCSS(
      "stroke",
      await colorOf(page, "foreground"),
    );
    await expect(
      setOf(page).getByText("chevron-down", { exact: true }),
    ).toBeVisible();
  });
}

test("the line of every icon stays inside its grid, with a pixel to spare at each edge", async ({
  page,
}: Fixtures) => {
  await open(page, docOf("jade", "guides/icons"));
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
