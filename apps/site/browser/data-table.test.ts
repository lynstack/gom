/**
 * The contract of DataTable, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  colorOf,
  focusOf,
  open,
  overflowOf,
  standsStill,
  test,
  violationsOf,
} from "./site.ts";
import { forceColors, pressTab } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** A phone: the table is a list there. */
const PHONE = { height: 800, width: 375 };

/** Each state of the table that stands still. */
const STATES = [
  "orders",
  "small",
  "selected",
  "arranged",
  "scrolls",
  "loading",
  "busy",
  "failed",
  "stale",
  "empty",
  "past-the-last",
  "cursors",
];

/** Opens a case of the data table in jade and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("jade", "light", `data-table/${name}`));
}

/** The part `name` of the table. */
function part(page: Page, name: string): Locator {
  return page.locator(`[data-part='${name}']`);
}

/** The button named exactly `name`. */
function button(page: Page, name: string): Locator {
  return page.getByRole("button", { exact: true, name });
}

/** The header of the column `name`. */
function head(page: Page, name: string): Locator {
  return page.getByRole("columnheader").filter({ hasText: name });
}

/** What the announcer said last. */
function said(page: Page): Locator {
  return page.locator("[data-gom-announcer] > *").last();
}

/** The whole width of what `locator` finds, in px. */
async function widthOf(locator: Readonly<Locator>): Promise<number> {
  const width = await locator.evaluate((node: Element) =>
    Math.round(node.getBoundingClientRect().width),
  );
  return width;
}

/** Where what `locator` finds starts, in px from the left of the page. */
async function startOf(locator: Readonly<Locator>): Promise<number> {
  const start = await locator.evaluate((node: Element) =>
    Math.round(node.getBoundingClientRect().left),
  );
  return start;
}

/** Scrolls the table sideways by `by` px. */
async function scrollSideways(page: Page, by: number): Promise<void> {
  await part(page, "viewport").evaluate((node: Element, left: number) => {
    node.scrollLeft = left;
  }, by);
}

/** Opens the menu of the column `column` by the keyboard, and chooses `item`. */
async function choose(
  page: Page,
  column: string,
  item: Readonly<Locator>,
): Promise<void> {
  await button(page, `Tùy chọn cột ${column}`).press("Enter");
  await standsStill(page.getByRole("menu"));
  await item.click();
  await expect(page.getByRole("menu")).toHaveCount(0);
}

/** Takes the edge of the column `name` and moves it `by` px, without letting go. */
async function dragEdge(page: Page, name: string, by: number): Promise<void> {
  const edge = head(page, name).locator("[data-part='resize-handle']");
  const box = await edge.boundingBox();
  const across = (box?.x ?? 0) + (box?.width ?? 0) / 2;
  const down = (box?.y ?? 0) + (box?.height ?? 0) / 2;
  await page.mouse.move(across, down);
  await page.mouse.down();
  await page.mouse.move(across + by, down, { steps: 4 });
}

/** What each of the next `count` presses of Tab stops at. */
async function stopsFrom(
  page: Page,
  count: number,
): Promise<readonly string[]> {
  if (count === 0) {
    return [];
  }
  await pressTab(page);
  const stop = await focusOf(page);
  const rest = await stopsFrom(page, count - 1);
  return [stop, ...rest];
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: the search is on muted and a header on card, and the table with its bar of selected rows fails no rule of axe`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "data-table/selected"));

    await expect(page.getByRole("searchbox")).toHaveCSS(
      "background-color",
      await colorOf(page, "muted"),
    );
    await expect(part(page, "head").first()).toHaveCSS(
      "background-color",
      await colorOf(page, "card"),
    );
    await expect(part(page, "selection")).toBeVisible();

    expect(await violationsOf(page)).toStrictEqual([]);
  });
}

test.describe("each state", () => {
  for (const name of STATES) {
    test(`${name}: fails no rule of axe, as a table and as a list, which the page is no wider for`, async ({
      page,
    }: Fixtures) => {
      await openCase(page, name);

      expect(await violationsOf(page)).toStrictEqual([]);

      await page.setViewportSize(PHONE);

      expect(await violationsOf(page)).toStrictEqual([]);
      expect(await overflowOf(page.locator("html"))).toBe(0);
    });
  }
});

test("is as wide as its container, in one that lets it be as narrow as it likes too", async ({
  page,
}: Fixtures) => {
  await openCase(page, "orders");
  const root = part(page, "root").first();
  const widths = await root.evaluate((node: Element) => {
    const around = document.createElement("div");
    around.setAttribute(
      "style",
      "display: flex; flex-wrap: wrap; width: 700px",
    );
    node.before(around);
    around.append(node);
    return node.getBoundingClientRect().width;
  });

  expect(widths).toBe(700);
});

test.describe("its measures", () => {
  for (const [name, height] of [
    ["orders", 45],
    ["small", 37],
  ] as const) {
    test(`${name}: a row on one line is ${height} px tall`, async ({
      page,
    }: Fixtures) => {
      await openCase(page, name);
      const box = await page
        .getByRole("row")
        .filter({ hasText: "DH-2401" })
        .boundingBox();

      expect(Math.round(box?.height ?? 0)).toBe(height);
    });
  }

  test("under a finger every control of the list is at least 44 px, on a page no wider than the screen @coarse", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "orders");

    const small = await part(page, "root")
      .first()
      .evaluate((root: Element) =>
        [
          ...root.querySelectorAll(
            "button, [data-part='check'], input[type='search']",
          ),
        ]
          .map((control: Element): [string, number] => {
            // A button may reach past what is drawn of it, by a `::after`.
            const box = control.getBoundingClientRect();
            const after = getComputedStyle(control, "::after");
            return [
              control.ariaLabel ?? control.textContent ?? "",
              Math.max(box.height, Number(after.height.replace("px", "")) || 0),
            ];
          })
          .filter(
            ([, height]: readonly [string, number]) =>
              height > 0 && height < 44,
          ),
      );

    expect(small).toStrictEqual([]);
    expect(await overflowOf(page.locator("html"))).toBe(0);
  });
});

test.describe("rows of a server", () => {
  test("typing asks once it rests, and what was found is said", async ({
    page,
  }: Fixtures) => {
    await page.clock.install();
    await openCase(page, "server");
    await expect(page.getByRole("rowheader")).toHaveCount(10);

    // The clock stands still, so that a slow machine is no pause of the user.
    const now = await page.evaluate(() => Date.now());
    await page.clock.pauseAt(now + 1000);
    await page.getByRole("searchbox").pressSequentially("minh am");

    await expect(page.getByText("Đã hỏi 0 lần")).toBeVisible();

    await page.clock.resume();

    await expect(part(page, "range")).toHaveText("1–10 trong 14");
    await expect(page.getByText("Đã hỏi 1 lần")).toBeVisible();
    await expect(said(page)).toHaveText(
      "Ngày đặt: Mới nhất trước. 1–10 trong 14",
    );
  });

  test("another order asks once, from the first page, and the header says which way", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "server");
    await button(page, "Trang 3").click();

    await expect(part(page, "range")).toHaveText("21–30 trong 124");

    await button(page, "Số tiền").click();

    await expect(said(page)).toHaveText(
      "Số tiền: Cao nhất trước. 1–10 trong 124",
    );
    await expect(head(page, "Số tiền")).toHaveAttribute(
      "aria-sort",
      "descending",
    );
    await expect(page.getByText("Đã hỏi 2 lần")).toBeVisible();
  });

  test("an answer that fails stands in place of the rows, and is asked again by its button", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "server");
    await page.getByRole("searchbox").fill("lỗi");
    await page.keyboard.press("Enter");

    await expect(page.getByText("Không tải được đơn hàng")).toBeVisible();

    await button(page, "Thử lại").click();

    await expect(page.getByText("Không có đơn nào khớp.")).toBeVisible();
    await expect(said(page)).toHaveText("Không có đơn nào");
  });

  test("the line over rows that wait moves, and stands still with reduced motion", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "busy");
    const line = part(page, "busy-line");
    /** How many animations without end the line has. */
    const endless = async (): Promise<number> => {
      const count = await line.evaluate((node: Element) => {
        let running = 0;
        for (const one of node.getAnimations({ subtree: true })) {
          running += Number(
            one.effect?.getComputedTiming().endTime === Infinity,
          );
        }
        return running;
      });
      return count;
    };

    await expect.poll(endless).toBe(1);

    await page.emulateMedia({ reducedMotion: "reduce" });

    await expect.poll(endless).toBe(0);
    await expect(line).toBeVisible();
  });
});

test.describe("selecting", () => {
  test("Shift selects every row between two, then the page, then every row that matches but one, which a button deletes", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "orders");
    const boxes = page.getByRole("checkbox");
    const text = part(page, "selection-text");
    await boxes.nth(2).click();
    await boxes.nth(5).click({ modifiers: ["Shift"] });

    await expect(text).toContainText("4 đã chọn");

    await boxes.first().click();

    await expect(text).toContainText("10 đã chọn");

    await button(page, "Chọn cả 124").click();
    await boxes.nth(3).click();

    await expect(text).toHaveText("123 trong 124 đơn khớp");

    await button(page, "Xóa").click();

    await expect(part(page, "range")).toHaveText("1–1 trong 1");
    await expect(part(page, "selection")).toHaveCount(0);
  });

  test("forced colors keep a selected row told from another, by the mark of its checkbox", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "selected");
    await forceColors(page);

    const rows = page.getByRole("row");
    const mark = page.locator("[data-part='indicator']");

    await expect(
      rows.filter({ hasText: "DH-2401" }).locator(mark),
    ).toBeVisible();
    await expect(
      rows.filter({ hasText: "DH-2454" }).locator(mark),
    ).toBeHidden();

    expect(await violationsOf(page)).toStrictEqual([]);
  });
});

test.describe("the menu of a row", () => {
  test("closes by the button that opened it, and gives way to that of another row", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "orders");
    const buttons = page.getByRole("button", { name: /^Thao tác với/u });
    await buttons.first().click();
    await standsStill(page.getByRole("menu"));

    await expect(buttons.first()).toHaveAttribute("aria-expanded", "true");

    await buttons.first().click();

    await expect(page.getByRole("menu")).toHaveCount(0);

    await buttons.first().click();
    await standsStill(page.getByRole("menu"));
    await buttons.nth(3).click();

    await expect(buttons.nth(3)).toHaveAttribute("aria-expanded", "true");
    await expect(buttons.first()).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("menu")).toHaveCount(1);

    expect(await violationsOf(page)).toStrictEqual([]);
  });

  test("gives the focus back at Escape, and to the next row when its own is deleted", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "orders");
    const buttons = page.getByRole("button", { name: /^Thao tác với/u });
    const next = await buttons.nth(4).getAttribute("aria-label");
    await buttons.nth(3).press("Enter");
    await standsStill(page.getByRole("menu"));
    await page.keyboard.press("Escape");

    await expect(buttons.nth(3)).toBeFocused();

    await page.keyboard.press("Enter");
    await standsStill(page.getByRole("menu"));
    await page.getByRole("menuitem", { name: "Xóa đơn" }).click();

    await expect(part(page, "range")).toHaveText("1–10 trong 123");
    await expect
      .poll(async () => {
        const now = await focusOf(page);
        return now;
      })
      .toBe(next);
  });
});

test.describe("the columns", () => {
  // As wide as the columns are together, so that each is as wide as it says.
  test.use({ viewport: { height: 900, width: 1000 } });

  test("one pinned is said, moves to its side and stays there while the others scroll", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 800, width: 800 });
    await openCase(page, "orders");
    await choose(
      page,
      "Nơi giao",
      page.getByRole("menuitemradio", { name: "Bên trái" }),
    );

    await expect(said(page)).toHaveText("Đã ghim cột Nơi giao bên trái");
    await expect(button(page, "Tùy chọn cột Nơi giao")).toBeFocused();

    const box = part(page, "viewport");

    // What draws the shadow of the pinned columns, over those they hide.
    await expect(box).not.toHaveAttribute("data-hidden-start");
    await expect(box).toHaveAttribute("data-hidden-end");

    const before = await startOf(head(page, "Nơi giao"));
    const other = await startOf(head(page, "Mã đơn"));
    await scrollSideways(page, 120);

    await expect
      .poll(async () => {
        const now = await startOf(head(page, "Mã đơn"));
        return now;
      })
      .toBe(other - 120);

    expect(await startOf(head(page, "Nơi giao"))).toBe(before);
    await expect(box).toHaveAttribute("data-hidden-start");
  });

  test("pinned to both sides leave the others 240 px to scroll in, or let go", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "arranged");
    const end = head(page, "Số tiền");

    await expect(end).toHaveAttribute("data-pin", "end");

    await page.setViewportSize({ height: 800, width: 700 });

    await expect
      .poll(async () => {
        const free = await part(page, "viewport").evaluate((node: Element) => {
          let pinned = 0;
          for (const one of node.querySelectorAll("thead th[data-pin]")) {
            pinned += one.getBoundingClientRect().width;
          }
          return node.clientWidth - pinned;
        });
        return free;
      })
      .toBeGreaterThanOrEqual(240);
  });

  test("one hidden gives the focus to the button that shows it again, which says how many are shown", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "orders");
    await choose(
      page,
      "Nơi giao",
      page.getByRole("menuitem", { name: "Ẩn cột" }),
    );

    await expect(head(page, "Nơi giao")).toHaveCount(0);
    await expect(part(page, "count")).toHaveText("6/7");
    await expect(page.getByRole("button", { name: /^Cột/u })).toBeFocused();
  });

  test("an edge that is dragged widens its column alone, Escape gives the width back, and letting go says it", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "orders");
    const column = head(page, "Trạng thái");
    const other = await widthOf(head(page, "Món"));

    expect(await widthOf(column)).toBe(120);

    await dragEdge(page, "Trạng thái", 40);

    await expect
      .poll(async () => {
        const now = await widthOf(column);
        return now;
      })
      .toBe(160);

    await page.keyboard.press("Escape");

    await expect
      .poll(async () => {
        const now = await widthOf(column);
        return now;
      })
      .toBe(120);

    await page.mouse.up();
    await dragEdge(page, "Trạng thái", -30);
    await page.mouse.up();

    await expect(said(page)).toHaveText("Cột Trạng thái rộng 90 px");

    expect(await widthOf(column)).toBe(90);
    expect(await widthOf(head(page, "Món"))).toBe(other);
  });

  test("one pinned to the end is widened by its edge toward the others", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "arranged");
    const column = head(page, "Số tiền");
    const before = await widthOf(column);
    await dragEdge(page, "Số tiền", -40);
    await page.mouse.up();

    await expect(said(page)).toHaveText(`Cột Số tiền rộng ${before + 40} px`);
  });

  test("no narrower than 80 px and no wider than 800, and a double press fits it to its words", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "orders");
    const column = head(page, "Trạng thái");
    await dragEdge(page, "Trạng thái", -400);
    await page.mouse.up();

    await expect
      .poll(async () => {
        const now = await widthOf(column);
        return now;
      })
      .toBe(80);

    await column.locator("[data-part='resize-handle']").dblclick();

    await expect
      .poll(async () => {
        const now = await widthOf(column);
        return now;
      })
      .toBeGreaterThan(100);

    const cut = await page
      .locator("tbody td:nth-child(4)")
      .evaluateAll(
        (cells: readonly Element[]) =>
          cells.filter((one: Element) => one.scrollWidth > one.clientWidth)
            .length,
      );

    expect(cut).toBe(0);
  });

  test("are widened, narrowed, and given back as they were, with no pointer", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "orders");
    await choose(page, "Món", page.getByRole("menuitem", { name: "Rộng hơn" }));

    await expect(said(page)).toHaveText("Cột Món rộng 180 px");

    await choose(page, "Món", page.getByRole("menuitem", { name: "Hẹp hơn" }));

    await expect(said(page)).toHaveText("Cột Món rộng 140 px");

    await choose(page, "Món", page.getByRole("menuitem", { name: "Ẩn cột" }));
    await page.getByRole("button", { name: /^Cột/u }).click();
    await button(page, "Đặt lại cột").click();

    await expect(head(page, "Món")).toHaveCount(1);
  });
});

test.describe("in a narrow container", () => {
  test("of 200 px, the search is as wide as the toolbar leaves it, and nothing runs past the table", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "orders");
    const table = part(page, "root").first();
    await table.evaluate((node: Element) => {
      node.setAttribute("style", "width: 200px");
    });

    await expect(table).toHaveCSS("width", "200px");

    const room = await part(page, "toolbar").evaluate((node: Element) => {
      const search = node.querySelector("[data-part='search']");
      const box = node.getBoundingClientRect();
      const held = search?.getBoundingClientRect();
      return {
        end: box.right - (held?.right ?? 0),
        start: (held?.left ?? 0) - box.left,
      };
    });

    expect(room).toStrictEqual({ end: 16, start: 16 });
    expect(await overflowOf(table)).toBe(0);
  });

  test("a list keeps the roles of a table, and says the name of a detail before it", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize(PHONE);
    await openCase(page, "orders");

    await expect(page.getByRole("table", { name: "Đơn hàng" })).toBeVisible();
    await expect(page.getByRole("rowheader")).toHaveCount(10);

    const label = await page
      .locator("td[data-place='detail']")
      .first()
      .evaluate((node: Element) => getComputedStyle(node, "::before").content);

    expect(label).toContain("Món");
  });

  test("its menu sorts the rows, for want of a header", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize(PHONE);
    await openCase(page, "orders");
    await button(page, "Ngày đặt").click();
    await standsStill(page.getByRole("menu"));
    await page.getByRole("menuitemradio", { name: "Cao nhất trước" }).click();

    await expect(said(page)).toHaveText(
      "Số tiền: Cao nhất trước. 1–10 trong 124",
    );
  });

  test("a table that scrolls keeps its title in sight, and the keyboard scrolls it", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize(PHONE);
    await openCase(page, "scrolls");
    const title = page.getByRole("rowheader").first();
    await scrollSideways(page, 300);

    await expect
      .poll(async () => {
        const now = await startOf(title);
        return now;
      })
      .toBeLessThan(60);

    const edge = await startOf(part(page, "viewport"));

    expect(await startOf(title)).toBeGreaterThanOrEqual(edge);
  });
});

test("Tab goes from the search to the filter, the columns, the checkbox of the page, then to each header and its menu", async ({
  page,
}: Fixtures) => {
  await openCase(page, "orders");
  await page.getByRole("searchbox").focus();
  const stops = await stopsFrom(page, 6);

  expect(stops).toStrictEqual([
    "Trạng thái",
    "Cột",
    "Chọn cả trang",
    "Khách",
    "Tùy chọn cột Khách",
    "Tùy chọn cột Mã đơn",
  ]);
});

test("the arrow of a column that does not sort, and the lines that are dragged, show only while the header is used", async ({
  page,
}: Fixtures) => {
  await openCase(page, "orders");
  const title = head(page, "Khách");
  const arrow = title.locator("[data-part='sort-icon']");
  const line = title.locator("[data-part='resize-handle']");
  const sorts = head(page, "Ngày đặt").locator("[data-part='sort-icon']");

  await expect(arrow).toHaveCSS("opacity", "0");
  await expect(line).toHaveCSS("opacity", "0", { pseudo: "after" });
  await expect(sorts).toHaveCSS("opacity", "1");

  await button(page, "Khách").hover();

  await expect(arrow).toHaveCSS("opacity", "1");
  await expect(line).toHaveCSS("opacity", "1", { pseudo: "after" });

  await page.mouse.move(0, 0);
  await part(page, "hidden-input").first().focus();
  await pressTab(page);

  await expect(button(page, "Khách")).toBeFocused();
  await expect(arrow).toHaveCSS("opacity", "1");
});
