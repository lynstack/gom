/**
 * The contract of Pagination, on the cases the site draws: what a person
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
  tintOf,
  violationsOf,
} from "./site.ts";
import { forceColors, pressTab, systemColorOf } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Opens a case of the pagination in jade and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("jade", "light", `pagination/${name}`));
}

/** The control named `name`, a button of an example or a link of a case. */
function control(page: Page, name: string, role: "button" | "link"): Locator {
  return page.getByRole(role, { exact: true, name });
}

/** One measure of the box of what `locator` finds, in px. */
async function measureOf(
  locator: Readonly<Locator>,
  measure: "height" | "width" | "x",
): Promise<number> {
  const length = await locator.evaluate(
    (node: Element, name: "height" | "width" | "x") =>
      node.getBoundingClientRect()[name],
    measure,
  );
  return length;
}

/** The width and the height of what `locator` finds, in px. */
async function sizeOf(
  locator: Readonly<Locator>,
): Promise<readonly [number, number]> {
  const width = await measureOf(locator, "width");
  const height = await measureOf(locator, "height");
  return [width, height];
}

/** Presses Enter on the arrow to the next page until `page` shows the page `last`, and gives where the arrow was after each press. */
async function goOnTo(
  page: Page,
  last: number,
  from = 1,
): Promise<readonly number[]> {
  if (from === last) {
    return [];
  }
  await page.keyboard.press("Enter");
  await expect(control(page, `Page ${from + 1}`, "button")).toHaveAttribute(
    "aria-current",
    "page",
  );
  const left = await measureOf(control(page, "Next page", "button"), "x");
  const rest = await goOnTo(page, last, from + 1);
  return [left, ...rest];
}

/** Makes what `locator` finds `width` px wide. */
async function widen(locator: Readonly<Locator>, width: number): Promise<void> {
  await locator.evaluate((node: Element, style: string) => {
    node.setAttribute("style", style);
  }, `width: ${width}px`);
}

/** The list of the pages, and what stands in for it. */
function listOf(page: Page): Locator {
  return page.locator("[data-part=list]");
}

/** The number of the current page, which stands in for the pages. */
function statusOf(page: Page): Locator {
  return page.locator("[data-part=status]");
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: the current page is primary on a tint of it, and another takes accent on hover`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "pagination/middle"));
    const current = control(page, "Trang 12", "link");
    const other = control(page, "Trang 13", "link");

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
}

test.describe("its measures", () => {
  for (const [name, height] of [
    ["middle", 40],
    ["small", 32],
  ] as const) {
    test(`pagination/${name} has controls ${height} px each way, 4 px apart`, async ({
      page,
    }: Fixtures) => {
      await openCase(page, name);
      const first = control(page, "Trang 11", "link");
      const next = control(page, "Trang 12", "link");
      const from = await measureOf(first, "x");
      const to = await measureOf(next, "x");

      expect(await sizeOf(first)).toStrictEqual([height, height]);
      expect(to - from).toBe(height + 4);
    });
  }

  test("@coarse four pages show on a phone, each control 44 px each way", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "few");

    await expect(listOf(page)).toBeVisible();
    expect(await sizeOf(control(page, "Trang trước", "link"))).toStrictEqual([
      44, 44,
    ]);
    expect(await sizeOf(control(page, "Trang 4", "link"))).toStrictEqual([
      44, 44,
    ]);
  });
});

test.describe("the width of its container", () => {
  test("shows the pages from 480 px, and their number under it, never both", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "middle");
    const root = page.getByRole("navigation", { name: "Các trang, ở giữa" });

    await widen(root, 480);

    await expect(listOf(page)).toBeVisible();
    await expect(statusOf(page)).toBeHidden();

    await widen(root, 479);

    await expect(listOf(page)).toBeHidden();
    await expect(statusOf(page)).toBeVisible();
    await expect(statusOf(page)).toHaveText("12 / 24");
  });

  test("thousands of pages fit in 480 px", async ({ page }: Fixtures) => {
    await openCase(page, "thousands");
    const root = page.getByRole("navigation", { name: "Hàng nghìn trang" });
    await widen(root, 480);
    const over = await root.evaluate(
      (node: Element) => node.scrollWidth - node.clientWidth,
    );

    expect(over).toBe(0);
  });
});

test.describe("moving through the pages", () => {
  test("the arrow stays under the pointer and keeps the focus to the last page, where it is dimmed", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "a-list");
    const next = control(page, "Next page", "button");
    const left = await measureOf(next, "x");
    await next.focus();

    const moved = await goOnTo(page, 24);

    expect(moved).toHaveLength(23);
    expect(
      moved.filter((after: number) => Math.abs(after - left) > 0.1),
    ).toStrictEqual([]);

    await expect(next).toHaveAttribute("aria-disabled", "true");
    await expect(next).toBeFocused();
    await expect(page.getByText("139–142 of 142")).toBeVisible();
  });

  test("Tab reaches a page, which shows the focus ring in ring", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "few");
    await pressTab(page);
    await pressTab(page);
    const first = control(page, "Trang 1", "link");

    await expect(first).toBeFocused();
    await expect(first).toHaveCSS("outline-width", "2px");
    await expect(first).toHaveCSS("outline-color", await colorOf(page, "ring"));
  });

  test("an arrow shows its name in a tooltip on hover", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "middle");
    await control(page, "Trang sau", "link").hover();

    await expect(page.locator("[role=tooltip]")).toHaveText("Trang sau");
  });

  test("a page of links is an address, which the browser goes to", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "middle");
    await control(page, "Trang 13", "link").click();

    await expect(page).toHaveURL(/#trang-13$/u);
  });
});

test("in forced colors the current page is filled in the system's color of what is selected, with its number and its ring in the system's colors", async ({
  page,
}: Fixtures) => {
  await forceColors(page);
  await openCase(page, "middle");
  const current = control(page, "Trang 12", "link");
  const selected = await systemColorOf(page, "Highlight");

  await expect(current).toHaveCSS("background-color", selected);
  await expect(current).toHaveCSS(
    "color",
    await systemColorOf(page, "HighlightText"),
  );
  // Else the browser lays a plate behind the number, in its own color.
  await expect(current).toHaveCSS("forced-color-adjust", "none");
  await expect(control(page, "Trang 13", "link")).not.toHaveCSS(
    "background-color",
    selected,
  );

  await current.focus();
  await page.keyboard.press("Shift");

  await expect(current).toHaveCSS("outline-color", selected);
});
