/**
 * The contract of Table, on the cases the site draws: what a person and
 * a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { PAGES, addressOf, colorOf, open, test, violationsOf } from "./site.ts";
import { pressTab, unableIn } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Opens a case of the table in jade and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("jade", "light", `table/${name}`));
}

/** The box around the table, which scrolls. */
function rootOf(page: Page): Locator {
  return page.locator("[data-part=root]").first();
}

/** The name of the column `name`. */
function columnOf(page: Page, name: string): Locator {
  return page.getByRole("columnheader", { exact: true, name });
}

/** One measure of the box of what `locator` finds, in px. */
async function measureOf(
  locator: Readonly<Locator>,
  measure: "height" | "left" | "right" | "top",
): Promise<number> {
  const length = await locator.evaluate(
    (node: Element, name: "height" | "left" | "right" | "top") =>
      node.getBoundingClientRect()[name],
    measure,
  );
  return length;
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: plain, it has lines in border alone, and its header is muted text on nothing`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "table/plain"));
    const cell = page.getByRole("cell", { name: "Tầng 3" });

    await expect(rootOf(page)).toHaveCSS("border-top-width", "0px");
    await expect(cell).toHaveCSS("border-top-width", "1px");
    await expect(cell).toHaveCSS(
      "border-top-color",
      await colorOf(page, "border"),
    );
    await expect(columnOf(page, "Khoản")).toHaveCSS(
      "color",
      await colorOf(page, "muted-foreground"),
    );
    expect(await violationsOf(page)).toStrictEqual([]);
  });

  test(`${theme} ${scheme}: in a card it is on card with a corner of 16 px, its header on card under a tint of muted`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "table/card"));

    await expect(rootOf(page)).toHaveCSS(
      "background-color",
      await colorOf(page, "card"),
    );
    await expect(rootOf(page)).toHaveCSS("border-top-left-radius", "16px");
    await expect(columnOf(page, "Khoản")).toHaveCSS(
      "background-color",
      await colorOf(page, "card"),
    );
    await expect(columnOf(page, "Khoản")).toHaveCSS(
      "background-image",
      /^linear-gradient/u,
    );
    expect(await violationsOf(page)).toStrictEqual([]);
  });
}

test.describe("its measures", () => {
  for (const [name, header, row] of [
    ["plain", 38, 45],
    ["plain-small", 34, 37],
  ] as const) {
    test(`table/${name} has a header of ${header} px and rows of ${row} px`, async ({
      page,
    }: Fixtures) => {
      await openCase(page, name);
      const rows = page.getByRole("row");

      expect(await measureOf(rows.nth(0), "height")).toBe(header);
      expect(await measureOf(rows.nth(1), "height")).toBe(row);
    });
  }

  test("numbers end where the name of their column does, at the edge of a plain table", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "plain");
    const amount = page.getByRole("cell", { name: "18.500.000 ₫" });

    await expect(amount).toHaveCSS("text-align", "end");
    await expect(columnOf(page, "Số tiền")).toHaveCSS("text-align", "end");
    await expect(amount).toHaveCSS("padding-right", "0px");
    expect(await measureOf(amount, "right")).toBeCloseTo(
      await measureOf(rootOf(page), "right"),
      1,
    );
  });

  test("the total is heavier than the rows, its name too", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "plain");

    await expect(page.getByRole("rowheader", { name: "Tổng" })).toHaveCSS(
      "font-weight",
      "600",
    );
    await expect(page.getByRole("rowheader", { name: "Cà phê" })).toHaveCSS(
      "font-weight",
      "500",
    );
  });

  test("with no header, no line stands above the first row, and one above the second", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "no-header");

    await expect(page.getByRole("cell", { name: "12 phút" })).toHaveCSS(
      "border-top-width",
      "0px",
    );
    await expect(page.getByRole("cell", { name: "48 MB" })).toHaveCSS(
      "border-top-width",
      "1px",
    );
  });
});

test.describe("scrolling", () => {
  test("in a card of a greatest height the header stays at the top, over the rows", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "sticky-header");
    const root = rootOf(page);
    const head = columnOf(page, "City");
    const before = await measureOf(head, "top");

    await root.evaluate((node: Element) => {
      node.scrollTop = 100;
    });

    await expect(root).toHaveJSProperty("scrollTop", 100);
    expect(await measureOf(head, "top")).toBe(before);
    // What a person sees at the header is the header, not a row under it.
    const seen = await head.evaluate((node: Element) => {
      const { left, top } = node.getBoundingClientRect();
      return document.elementFromPoint(left + 20, top + 10) === node;
    });
    expect(seen).toBe(true);
  });

  test("a table wider than its place takes the focus, says its name, and the keys scroll it, while its label stays", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "wide");
    const region = page.getByRole("region", { name: "Thiết bị đã vào" });
    const label = region.locator("[data-part=label]");
    const left = await measureOf(label, "left");

    await pressTab(page);

    await expect(region).toBeFocused();
    await expect(region).toHaveCSS("outline-width", "2px");
    await expect(region).toHaveCSS(
      "outline-color",
      await colorOf(page, "ring"),
    );

    // The key is held: WebKit scrolls for as long as it is down, and
    // hardly at all for a key let go at once.
    await page.keyboard.down("ArrowRight");

    await expect
      .poll(async () => {
        const scrolled = await region.evaluate(
          (node: Element) => node.scrollLeft,
        );
        return scrolled;
      })
      .toBeGreaterThan(20);
    await page.keyboard.up("ArrowRight");

    expect(await measureOf(label, "left")).toBe(left);
  });

  test("one whose place becomes too narrow takes the focus from then on, and the page has no error", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "card");
    const root = rootOf(page);

    await expect(root).not.toHaveAttribute("tabindex");

    // Chromium tells an error of its observers to the window alone.
    await page.evaluate(() => {
      globalThis.addEventListener(
        "error",
        ({ message }: { readonly message: string }) => {
          document.body.dataset["error"] = message;
        },
      );
    });
    await root.evaluate((node: Element) => {
      node.setAttribute("style", "width: 150px");
    });

    await expect(root).toHaveAttribute("tabindex", "0");
    await expect(page.locator("body")).not.toHaveAttribute("data-error");
  });

  test("one that holds buttons takes no focus of its own: Tab goes to the first button", async ({
    page,
  }: Fixtures) => {
    unableIn(
      page,
      "firefox",
      "Firefox makes every element that scrolls a stop of Tab, whatever it holds, so the table is one there before its first button.",
    );
    await openCase(page, "wide-with-buttons");

    await expect(rootOf(page)).not.toHaveAttribute("tabindex");

    await pressTab(page);

    await expect(
      page.getByRole("button", { name: "Thu hồi" }).first(),
    ).toBeFocused();
  });

  test("one that fits is no region and no stop of Tab", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "card");

    await expect(
      page.getByRole("region", { name: "Chi phí, trong thẻ" }),
    ).toHaveCount(0);
    await expect(rootOf(page)).not.toHaveAttribute("tabindex");
  });

  test("@coarse on a phone a wide table scrolls in itself, and the page does not", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "invoices");
    const over = await rootOf(page).evaluate((node: Element) => ({
      page:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
      table: node.scrollWidth - node.clientWidth,
    }));

    expect(over.table).toBeGreaterThan(0);
    expect(over.page).toBe(0);
  });
});
