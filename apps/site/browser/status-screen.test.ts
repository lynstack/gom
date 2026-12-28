/**
 * The contract of StatusScreen, on the cases the site draws: what a
 * person and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  NO_TIME,
  TYPEFACE,
  forceColors,
  pressTab,
  toPartOfPixel,
} from "./engines.ts";
import {
  PAGES,
  addressOf,
  colorOf,
  open,
  test,
  tintOf,
  violationsOf,
} from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** How opaque the tint of a circle is, in percent. */
const TINT = 10;

/** The first status screen on the page: the root that holds a heading of the page. */
function screenOf(page: Page): Locator {
  return page.locator("[data-part='root']:has(> h1)").first();
}

/** The part `name` of the first status screen on the page. */
function partOf(page: Page, name: string): Locator {
  return screenOf(page).locator(`> [data-part='${name}']`);
}

/** A box on the page, in px, as the tests compare two. */
interface Box {
  readonly bottom: number;
  readonly height: number;
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly width: number;
}

/** Where `part` stands on the page. */
async function boxOf(part: Readonly<Locator>): Promise<Box> {
  const box = await part.evaluate((node: Element) => {
    const { bottom, height, left, right, top, width } =
      node.getBoundingClientRect();
    return { bottom, height, left, right, top, width };
  });
  return {
    bottom: toPartOfPixel(box.bottom),
    height: toPartOfPixel(box.height),
    left: toPartOfPixel(box.left),
    right: toPartOfPixel(box.right),
    top: toPartOfPixel(box.top),
    width: toPartOfPixel(box.width),
  };
}

/** The corner of `part`, in px: that of a circle is half of its side at least. */
async function cornerOf(part: Readonly<Locator>): Promise<number> {
  const corner = await part.evaluate((node: Element) =>
    Number(getComputedStyle(node).borderTopLeftRadius.replace("px", "")),
  );
  return corner;
}

/** How far the middle of `inner` is from the middle of `outer`, across and down, in px. */
function offCenter(inner: Box, outer: Box): readonly [number, number] {
  return [
    Math.abs((inner.left + inner.right) / 2 - (outer.left + outer.right) / 2),
    Math.abs((inner.top + inner.bottom) / 2 - (outer.top + outer.bottom) / 2),
  ];
}

/** The color of the circle of each variant, as the page computes it. */
async function fillOf(page: Page, variant: string): Promise<string> {
  const fill =
    variant === "neutral"
      ? await colorOf(page, "muted")
      : await tintOf(page, variant, TINT);
  return fill;
}

/** The color of the icon of each variant: the token it is drawn in. */
const ICONS = {
  destructive: "destructive",
  neutral: "muted-foreground",
  primary: "primary",
} as const;

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    for (const variant of ["neutral", "primary", "destructive"] as const) {
      test(`${variant} fills the circle and colors its icon, with the title in foreground and the description in muted-foreground`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `status-screen/${variant}`));
        const circle = partOf(page, "indicator");

        await expect(circle).toHaveCSS(
          "background-color",
          await fillOf(page, variant),
        );
        await expect(circle).toHaveCSS(
          "color",
          await colorOf(page, ICONS[variant]),
        );
        await expect(partOf(page, "title")).toHaveCSS(
          "color",
          await colorOf(page, "foreground"),
        );
        await expect(partOf(page, "description")).toHaveCSS(
          "color",
          await colorOf(page, "muted-foreground"),
        );
        await expect(screenOf(page)).toHaveCSS(
          "background-color",
          "rgba(0, 0, 0, 0)",
        );
      });
    }
  });
}

test.describe("its measures", () => {
  test("the column is 576 px wide at most, with 64 px above and below and 16 px at each side, and its words in the middle", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/neutral"));
    const root = screenOf(page);

    await expect(root).toHaveCSS("max-width", "576px");
    await expect(root).toHaveCSS("padding", "64px 16px");
    await expect(root).toHaveCSS("text-align", "center");

    const box = await boxOf(root);

    expect(box.width).toBe(576);
  });

  test("the circle is 48 px with an icon of 24 px in its middle, and an edge of 1 px that no eye sees", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/neutral"));
    const circle = partOf(page, "indicator");
    const box = await boxOf(circle);
    const icon = await boxOf(circle.locator("svg"));

    expect([box.width, box.height]).toStrictEqual([48, 48]);
    expect([icon.width, icon.height]).toStrictEqual([24, 24]);
    expect(offCenter(icon, box)).toStrictEqual([0, 0]);
    expect(await cornerOf(circle)).toBeGreaterThanOrEqual(box.width / 2);
    await expect(circle).toHaveCSS("border-top-width", "1px");
    await expect(circle).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
  });

  test("the title is 20 px on a 28 px line at weight 600, and the description 14 px on a 20 px line, 448 px wide at most", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/neutral"));
    const title = partOf(page, "title");
    const description = partOf(page, "description");

    await expect(title).toHaveCSS("font-size", "20px");
    await expect(title).toHaveCSS("line-height", "28px");
    await expect(title).toHaveCSS("font-weight", "600");
    await expect(title).toHaveCSS("font-family", TYPEFACE);
    await expect(title).toHaveCSS("text-wrap-style", "balance");
    await expect(description).toHaveCSS("font-size", "14px");
    await expect(description).toHaveCSS("line-height", "20px");
    await expect(description).toHaveCSS("font-weight", "400");
    await expect(description).toHaveCSS("max-width", "448px");
    // A browser that has no `pretty` wraps the description as usual:
    // Firefox has none.
    const pretty = await page.evaluate(() =>
      CSS.supports("text-wrap-style", "pretty"),
    );
    await expect(description).toHaveCSS(
      "text-wrap-style",
      pretty ? "pretty" : "auto",
    );
  });

  test("the title is 16 px under the circle, the description 8 px under the title, and the actions 24 px under the words", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/neutral"));
    const circle = await boxOf(partOf(page, "indicator"));
    const title = await boxOf(partOf(page, "title"));
    const description = await boxOf(partOf(page, "description"));
    const action = await boxOf(partOf(page, "action"));

    expect([
      title.top - circle.bottom,
      description.top - title.bottom,
      action.top - description.bottom,
    ]).toStrictEqual([16, 8, 24]);
  });

  test("two actions stand on one line, 8 px apart, in the middle of the column", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/two-actions"));
    const buttons = partOf(page, "action").getByRole("button");
    const first = await boxOf(buttons.nth(0));
    const second = await boxOf(buttons.nth(1));
    const root = await boxOf(screenOf(page));

    expect(second.top).toBe(first.top);
    expect(second.left - first.right).toBe(8);
    expect(
      Math.abs((first.left + second.right) / 2 - (root.left + root.right) / 2),
    ).toBeLessThanOrEqual(0.5);
  });

  test("what was kept is 24 px under the actions, as wide as the column inside its sides, and starts from the start", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/kept"));
    const root = await boxOf(screenOf(page));
    const action = await boxOf(partOf(page, "action"));
    const body = await boxOf(partOf(page, "body"));

    expect(body.top - action.bottom).toBe(24);
    expect([body.left - root.left, root.right - body.right]).toStrictEqual([
      16, 16,
    ]);
    await expect(partOf(page, "body")).toHaveCSS("text-align", "start");
  });

  test("a screen of a title alone has no description, no actions and nothing kept", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/title-alone"));

    await expect(partOf(page, "title")).toBeVisible();
    await expect(screenOf(page).locator("> *")).toHaveCount(2);
  });
});

test.describe("in a page", () => {
  test("it takes the room under the header, and stands in the middle of it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/in-a-page"));
    const root = await boxOf(screenOf(page));
    const frame = await boxOf(screenOf(page).locator("xpath=.."));
    const circle = await boxOf(partOf(page, "indicator"));
    const action = await boxOf(partOf(page, "action"));

    // The frame is 440 px with an edge of 1 px, and its header 48 px.
    expect(root.height).toBe(440 - 2 - 48);
    expect(root.bottom).toBe(frame.bottom - 1);
    expect(
      Math.abs(circle.top - root.top - (root.bottom - action.bottom)),
    ).toBeLessThanOrEqual(0.5);
    expect(offCenter(circle, root)[0]).toBeLessThanOrEqual(0.5);
  });
});

test.describe("the focus", () => {
  test("goes to the title when the button a person pressed by the keyboard gives way to the screen, with the ring 2 px wide and 2 px away", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/appears"));
    await pressTab(page);

    await expect(page.getByRole("button", { name: "Xóa clip" })).toBeFocused();

    await page.keyboard.press("Enter");
    const title = partOf(page, "title");

    await expect(title).toBeFocused();
    await expect(title).toHaveCSS("outline-style", "solid");
    await expect(title).toHaveCSS("outline-width", "2px");
    await expect(title).toHaveCSS("outline-offset", "2px");
    await expect(title).toHaveCSS("outline-color", await colorOf(page, "ring"));
    await expect(title).toHaveCSS("border-top-left-radius", "6px");
  });

  test("goes to the title after a press of the pointer too, with no ring", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/appears"));
    await page.getByRole("button", { name: "Xóa clip" }).click();
    const title = partOf(page, "title");

    await expect(title).toBeFocused();
    await expect(title).toHaveCSS("outline-style", "none");
  });

  test("goes to a title under what the window shows without a scroll of the page", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 120, width: 720 });
    await open(page, addressOf("jade", "light", "status-screen/appears"));
    await pressTab(page);
    await page.keyboard.press("Enter");
    const title = partOf(page, "title");

    await expect(title).toBeFocused();

    const scrolled = await page.evaluate(() => scrollY);
    const { top } = await boxOf(title);

    expect(top + scrolled).toBeGreaterThan(120);
    expect(scrolled).toBe(0);
  });

  test("stays on a button that is still in the page when the screen appears under it", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "status-screen/appears-under-a-header"),
    );
    await pressTab(page);
    await page.keyboard.press("Enter");

    await expect(partOf(page, "title")).toBeVisible();
    await expect(page.getByRole("button", { name: "Xóa clip" })).toBeFocused();
  });

  test("is not taken when the page loads with the screen in it, and Tab passes the title by", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/neutral"));

    await expect(partOf(page, "title")).toBeVisible();
    await expect(partOf(page, "title")).toHaveAttribute("tabindex", "-1");
    expect(
      await page.evaluate(() => document.activeElement === document.body),
    ).toBe(true);

    await pressTab(page);

    await expect(
      page.getByRole("button", { name: "Tạo clip mới" }),
    ).toBeFocused();
  });
});

test.describe("in a place 320 px wide", () => {
  test("the title wraps with no mark of a stacked accent cut, each action takes a line, and nothing is wider than its place", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "status-screen/stacked-accents"),
    );
    const title = partOf(page, "title");
    const buttons = partOf(page, "action").getByRole("button");
    const root = await boxOf(screenOf(page));

    const ink = await title.evaluate((node: Element) => {
      const style = getComputedStyle(node);
      const pen = document.createElement("canvas").getContext("2d");
      if (pen === null) {
        return Number.NaN;
      }
      pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const text = pen.measureText("ẤỄỖỰ gjpqy");
      return text.actualBoundingBoxAscent + text.actualBoundingBoxDescent;
    });

    const lines = await boxOf(title);
    const first = await boxOf(buttons.nth(0));
    const second = await boxOf(buttons.nth(1));

    expect(root.width).toBe(320);
    expect(lines.height).toBe(56);
    // Chromium measures the marks over Ấ and under Ự 27.9 px tall
    // together on macOS, and 29 px on Linux, 1 px more than the line.
    // Nothing clips them: they stand in the room around the title.
    expect(ink).toBeGreaterThan(26);
    expect(ink).toBeLessThanOrEqual(29);
    await expect(title).toHaveCSS("overflow", "visible");
    expect(second.top).toBeGreaterThanOrEqual(first.bottom + 8);
    expect(
      await screenOf(page).evaluate(
        (node: Element) => node.scrollWidth <= node.clientWidth,
      ),
    ).toBe(true);
  });

  test("a word longer than a line breaks, in the title and in the description", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/long-word"));
    const root = await boxOf(screenOf(page));
    const title = await boxOf(partOf(page, "title"));
    const description = await boxOf(partOf(page, "description"));

    expect(root.width).toBe(320);
    expect(title.height).toBeGreaterThan(28);
    expect(title.right).toBeLessThanOrEqual(root.right - 16);
    expect(description.right).toBeLessThanOrEqual(root.right - 16);
    expect(
      await screenOf(page).evaluate(
        (node: Element) => node.scrollWidth <= node.clientWidth,
      ),
    ).toBe(true);
  });
});

test.describe("how it appears", () => {
  test("it fades in over 200 ms, and stands whole once it has", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/neutral"));
    const root = screenOf(page);

    await expect(root).toHaveCSS("animation-name", "gom-scrim-in");
    await expect(root).toHaveCSS("animation-duration", "0.2s");
    await expect(root).toHaveCSS("animation-iteration-count", "1");
    await expect
      .poll(async () => {
        const running = await root.evaluate(
          (node: Element) => node.getAnimations().length,
        );
        return running;
      })
      .toBe(0);
    await expect(root).toHaveCSS("opacity", "1");
  });

  test("with reduced motion it is there at once", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, addressOf("jade", "light", "status-screen/neutral"));
    const root = screenOf(page);

    await expect(root).toHaveCSS("animation-duration", NO_TIME);
    await expect(root).toHaveCSS("opacity", "1");
  });
});

test.describe("what it is not", () => {
  for (const variant of ["neutral", "primary", "destructive"]) {
    test(`a color alone: in forced colors the circle of ${variant} is drawn by its edge`, async ({
      page,
    }: Fixtures) => {
      await forceColors(page);
      await open(page, addressOf("jade", "light", `status-screen/${variant}`));
      const circle = partOf(page, "indicator");

      await expect(circle).toHaveCSS("border-top-width", "1px");
      await expect(circle).not.toHaveCSS(
        "border-top-color",
        "rgba(0, 0, 0, 0)",
      );
    });
  }

  test("a region of its own or a live one: it has no role, its circle is hidden from screen readers, and its title is a heading of the page", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "status-screen/destructive"));

    await expect(screenOf(page)).not.toHaveAttribute("role");
    await expect(screenOf(page)).not.toHaveAttribute("aria-live");
    await expect(partOf(page, "indicator")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await expect(
      page.getByRole("heading", { level: 1, name: "Không tải được clip" }),
    ).toBeVisible();
  });
});

test.describe("the rules of axe", () => {
  for (const name of ["not-found", "failed", "locked", "kept", "in-a-page"]) {
    test(`hold on ${name}`, async ({ page }: Fixtures) => {
      await open(page, addressOf("jade", "light", `status-screen/${name}`));
      await expect(partOf(page, "title")).toBeVisible();

      expect(await violationsOf(page)).toStrictEqual([]);
    });
  }
});
