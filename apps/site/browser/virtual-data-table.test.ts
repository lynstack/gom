/**
 * The contract of VirtualDataTable, on the cases the site draws: which
 * rows are in the page while a person scrolls, and how more are asked for.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  open,
  overflowOf,
  test,
  violationsOf,
} from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** How many rows the longest case has. */
const MANY = 10_000;

/** Far more rows than are ever in the page at once, of those that the longest case has. */
const AT_ONCE = 40;

/** A phone: the table is a list there. */
const PHONE = { height: 800, width: 375 };

/**
 * What Firefox logs of any page that moves what is in it as it scrolls,
 * as rows that are drawn only in sight do. It is advice, and no fault:
 * the rows beyond those in sight are there for the frame it speaks of.
 */
const ADVICE = "appears to use a scroll-linked positioning effect";

test.use({ expected: [ADVICE] });

/** Opens a case of the table in jade and light, once its rows are in. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("jade", "light", `virtual-data-table/${name}`));
  await page.getByRole("rowheader").first().waitFor();
}

/** The box that scrolls. */
function viewport(page: Page): Locator {
  return page.locator("[data-part='viewport']");
}

/** Scrolls the box to `top` px. */
async function scrollTo(page: Page, top: number): Promise<void> {
  await viewport(page).evaluate((node: Element, to: number) => {
    node.scrollTop = to;
  }, top);
}

/** Scrolls the box to its very end, which rows that are measured on the way may move. */
async function scrollToEnd(page: Page): Promise<void> {
  await viewport(page).evaluate((node: Element) => {
    node.scrollTop = node.scrollHeight;
  });
}

/** The `aria-rowindex` of each row in the page that stands in the box, in part at least. */
async function rowsInSight(page: Page): Promise<readonly number[]> {
  const rows = await viewport(page).evaluate((box: Element) => {
    const sight = box.getBoundingClientRect();
    return [...box.querySelectorAll("tbody [data-part='row']")]
      .filter((row: Element) => {
        const { bottom, top } = row.getBoundingClientRect();
        return bottom > sight.top && top < sight.bottom;
      })
      .map((row: Element) => Number(row.getAttribute("aria-rowindex")));
  });
  return rows;
}

/** Whether rows that follow one another, with none missing, fill the box from its header to its end. */
async function isFilled(page: Page): Promise<boolean> {
  const rows = await rowsInSight(page);
  const filled = await viewport(page).evaluate((box: Element) => {
    const { bottom } = box.getBoundingClientRect();
    const last = [...box.querySelectorAll("tbody [data-part='row']")].at(-1);
    return (last?.getBoundingClientRect().bottom ?? 0) >= bottom - 1;
  });
  const first = rows.at(0) ?? 0;
  return (
    filled &&
    rows.length > 1 &&
    rows.every((row: number, at: number) => row === first + at)
  );
}

/** The most rows that are in the page at any of `places`, in px from the top, each of which they fill. */
async function mostAt(page: Page, places: readonly number[]): Promise<number> {
  const [top, ...others] = places;
  if (top === undefined) {
    return 0;
  }
  await scrollTo(page, top);
  await expect
    .poll(async () => {
      const now = await isFilled(page);
      return now;
    })
    .toBe(true);
  const count = await page.locator("tbody [data-part='row']").count();
  return Math.max(count, await mostAt(page, others));
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: fails no rule of axe`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "virtual-data-table/many"));

    expect(await violationsOf(page)).toStrictEqual([]);
  });
}

for (const [name, viewportSize] of [
  ["as a table", { height: 900, width: 1100 }],
  ["as a list", PHONE],
] as const) {
  test(`${name}, ten thousand rows are counted, and few of them are in the page wherever it is scrolled to`, async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize(viewportSize);
    await openCase(page, "many");
    const rows = page.locator("tbody [data-part='row']");

    await expect(page.getByRole("table")).toHaveAttribute(
      "aria-rowcount",
      String(MANY + 1),
    );

    expect(await mostAt(page, [0, 3000, 100_000, 0])).toBeLessThan(AT_ONCE);
    await expect(rows.first()).toHaveAttribute("aria-rowindex", "2");

    await expect
      .poll(async () => {
        await scrollToEnd(page);
        const inSight = await rowsInSight(page);
        return inSight.at(-1);
      })
      .toBe(MANY + 1);

    expect(await overflowOf(page.locator("html"))).toBe(0);
  });
}

test("the header stays in sight, and a row that was selected still is when it is scrolled back to", async ({
  page,
}: Fixtures) => {
  await openCase(page, "many");
  const box = page.getByRole("checkbox").nth(2);
  await box.click();
  const header = page.getByRole("columnheader", { name: /^Khách/u });
  const before = await header.boundingBox();
  await scrollTo(page, 100_000);
  await expect
    .poll(async () => {
      const now = await isFilled(page);
      return now;
    })
    .toBe(true);

  expect(await header.boundingBox()).toStrictEqual(before);

  await scrollTo(page, 0);

  await expect(box).toBeChecked();
});

test("asks for more before the last row, says when that failed, and asks again by its button", async ({
  page,
}: Fixtures) => {
  await openCase(page, "orders");
  const retry = page.getByRole("button", { name: "Thử lại" });

  await expect
    .poll(async () => {
      await scrollToEnd(page);
      const failed = await retry.count();
      return failed;
    })
    .toBe(1);

  await expect(page.getByText("Không tải thêm được.")).toBeVisible();

  await retry.click();

  await expect
    .poll(async () => {
      await scrollToEnd(page);
      const inSight = await rowsInSight(page);
      return inSight.at(-1);
    })
    .toBe(125);

  await page.getByRole("button", { exact: true, name: "Khách" }).click();

  await expect
    .poll(async () => {
      const top = await viewport(page).evaluate(
        (node: Element) => node.scrollTop,
      );
      return top;
    })
    .toBe(0);
});

test("is 560 px tall, or as tall as the app says, with no more rows than that needs", async ({
  page,
}: Fixtures) => {
  await openCase(page, "many");
  const frame = page.locator("[data-part='frame']");
  const before = await frame.boundingBox();

  expect(Math.round(before?.height ?? 0)).toBe(560);

  const root = page.locator("[data-part='root']").first();
  await root.evaluate((node: Element) => {
    node.setAttribute("style", "height: 300px");
  });

  await expect
    .poll(async () => {
      const box = await root.boundingBox();
      return Math.round(box?.height ?? 0);
    })
    .toBe(300);
  await expect
    .poll(async () => {
      const now = await isFilled(page);
      return now;
    })
    .toBe(true);

  const after = await frame.boundingBox();

  expect(Math.round(after?.height ?? 0)).toBeLessThan(300);
});

test("as a list with nothing to press in its rows, it takes the focus itself, and the keys scroll it", async ({
  page,
}: Fixtures) => {
  await page.setViewportSize(PHONE);
  await openCase(page, "a-log");
  const box = viewport(page);

  await expect(box).toHaveAttribute("tabindex", "0");

  await box.press("End");

  await expect
    .poll(async () => {
      const top = await box.evaluate((node: Element) => node.scrollTop);
      return top;
    })
    .toBeGreaterThan(0);

  expect(await violationsOf(page)).toStrictEqual([]);

  await page.setViewportSize({ height: 900, width: 1100 });

  await expect(box).not.toHaveAttribute("tabindex");
});
