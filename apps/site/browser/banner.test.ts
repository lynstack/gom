/**
 * The contract of Banner, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  colorOf,
  open,
  test,
  tintOf,
  violationsOf,
} from "./site.ts";
import { TYPEFACE, forceColors, pressTab, toPartOfPixel } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** How opaque a destructive banner lays its token under its own color, in percent. */
const TINT = 10;

/** Each variant with a fill of its own token, and the token of its words. */
const FILLED = [
  ["success", "success", "success-foreground"],
  ["warning", "warning", "warning-foreground"],
] as const;

const VARIANTS = ["neutral", "success", "warning", "destructive"] as const;

/** The part `name` of the banner on the page, the first when the page draws several. */
function partOf(page: Page, name: string): Locator {
  return page.locator(`[data-part='${name}']`).first();
}

/** The button that closes the banner of a case in Vietnamese. */
function closeOf(page: Page): Locator {
  return page.getByRole("button", { name: "Đóng" });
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

/** The lines that the announcer's region of `politeness` holds. */
async function saidIn(
  page: Page,
  politeness: "assertive" | "polite",
): Promise<readonly string[]> {
  const lines = await page
    .locator(`body > [data-gom-announcer='${politeness}'] > *`)
    .allTextContents();
  return lines;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("a neutral box has no fill, an edge in border, its words in foreground and its sign in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "banner/neutral"));
      const root = partOf(page, "root");

      await expect(root).toHaveCSS("background-color", TRANSPARENT);
      await expect(root).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
      await expect(root).toHaveCSS("color", await colorOf(page, "foreground"));
      await expect(partOf(page, "indicator")).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
    });

    test("a neutral strip is filled with muted, with an edge under it in border", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "banner/strip-neutral"));
      const root = partOf(page, "root");

      await expect(root).toHaveCSS(
        "background-color",
        await colorOf(page, "muted"),
      );
      await expect(root).toHaveCSS(
        "border-bottom-color",
        await colorOf(page, "border"),
      );
      await expect(root).toHaveCSS("color", await colorOf(page, "foreground"));
      await expect(partOf(page, "indicator")).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
    });

    for (const layout of ["", "strip-"] as const) {
      for (const [variant, fill, text] of FILLED) {
        test(`${layout}${variant} is filled with ${fill}, and its words, its sign and its cross are in ${text}`, async ({
          page,
        }: Fixtures) => {
          await open(
            page,
            addressOf(theme, scheme, `banner/${layout}${variant}`),
          );
          const color = await colorOf(page, text);

          await expect(partOf(page, "root")).toHaveCSS(
            "background-color",
            await colorOf(page, fill),
          );
          await expect(partOf(page, "root")).toHaveCSS("color", color);
          await expect(partOf(page, "indicator")).toHaveCSS("color", color);
          await expect(closeOf(page)).toHaveCSS("color", color);
        });
      }

      test(`${layout}destructive is filled with destructive at 10%, and its words, its sign and its cross are in destructive`, async ({
        page,
      }: Fixtures) => {
        await open(
          page,
          addressOf(theme, scheme, `banner/${layout}destructive`),
        );
        const color = await colorOf(page, "destructive");

        await expect(partOf(page, "root")).toHaveCSS(
          "background-color",
          await tintOf(page, "destructive", TINT),
        );
        await expect(partOf(page, "root")).toHaveCSS("color", color);
        await expect(partOf(page, "indicator")).toHaveCSS("color", color);
        await expect(closeOf(page)).toHaveCSS("color", color);
      });
    }

    for (const variant of VARIANTS) {
      test(`${variant}: the button that closes shows the ring on the banner's fill with the focus, and accent under the pointer`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `banner/${variant}`));
        const close = closeOf(page);

        await pressTab(page);
        await pressTab(page);

        await expect(close).toBeFocused();
        await expect(close).toHaveCSS("outline-style", "solid");
        await expect(close).toHaveCSS("outline-width", "2px");
        await expect(close).toHaveCSS("outline-offset", "2px");
        await expect(close).toHaveCSS(
          "outline-color",
          await colorOf(page, "ring"),
        );

        await close.hover();

        await expect(close).toHaveCSS(
          "background-color",
          await colorOf(page, "accent"),
        );
        await expect(close).toHaveCSS(
          "color",
          await colorOf(page, "accent-foreground"),
        );
      });
    }

    test("the action, the app's own outline button, is filled with card on the fill of the banner", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "banner/destructive"));
      const action = page.getByRole("button", { name: "Thử lại" });

      await expect(action).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(action).toHaveCSS(
        "color",
        await colorOf(page, "foreground"),
      );
    });
  });
}

test.describe("its size", () => {
  test("a box of one line is 46 px tall, with 12 px above and below, 16 px at each side, a corner of 14 px and an edge of 1 px", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/passing"));
    const root = partOf(page, "root");

    await expect(root).toHaveCSS("height", "46px");
    await expect(root).toHaveCSS("padding", "12px 16px");
    await expect(root).toHaveCSS("border-radius", "14px");
    await expect(root).toHaveCSS("border-width", "1px");
    await expect(root).toHaveCSS("box-shadow", "none");
  });

  test("a strip of one line is 45 px tall with its action, with no corner and an edge under it alone", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/strip"));
    const root = partOf(page, "root");

    await expect(root).toHaveCSS("height", "45px");
    // Each side alone: Firefox gives the shorthand as it is written.
    await expect(root).toHaveCSS("padding-block", "12px");
    await expect(root).toHaveCSS("padding-left", "16px");
    await expect(root).toHaveCSS("padding-right", "16px");
    await expect(root).toHaveCSS("border-radius", "0px");
    await expect(root).toHaveCSS("border-width", "0px 0px 1px");
  });

  test("a strip goes from edge to edge of its place", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/strip"));
    const root = await boxOf(partOf(page, "root"));
    const place = await boxOf(partOf(page, "root").locator("xpath=.."));

    // The place has an edge of 1 px at each side.
    expect([root.left - place.left, place.right - root.right]).toStrictEqual([
      1, 1,
    ]);
  });

  test("a strip told the width of the page's column fills its place, and the room at each of its sides ends where the column's does", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/strip-in-column"));
    const root = partOf(page, "root");
    const [strip, place, column, sign, end] = await Promise.all([
      boxOf(root),
      boxOf(root.locator("xpath=..")),
      boxOf(root.locator("xpath=following-sibling::p")),
      boxOf(partOf(page, "indicator")),
      root.evaluate((node: Element) =>
        Number(getComputedStyle(node).paddingInlineEnd.replace("px", "")),
      ),
    ]);

    expect([strip.left, strip.right]).toStrictEqual([place.left, place.right]);
    expect(column.right - column.left).toBe(448);
    // The column has 16 px of room at each side.
    expect([sign.left, strip.right - end]).toStrictEqual([
      column.left + 16,
      column.right - 16,
    ]);
  });

  test("a strip narrower than the page's column has 16 px at each side @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/strip-in-column"));

    const root = partOf(page, "root");

    await expect(root).toHaveCSS("padding-left", "16px");
    await expect(root).toHaveCSS("padding-right", "16px");
  });

  test("its words are 14 px on a 20 px line in Be Vietnam Pro: the title at weight 600, and the message at 400, 2 px under it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/warning"));
    const title = partOf(page, "title");
    const message = partOf(page, "message");

    await expect(title).toHaveCSS("font-size", "14px");
    await expect(title).toHaveCSS("line-height", "20px");
    await expect(title).toHaveCSS("font-weight", "600");
    await expect(title).toHaveCSS("font-family", TYPEFACE);
    await expect(message).toHaveCSS("font-weight", "400");
    await expect(message).toHaveCSS("line-height", "20px");

    const [over, under] = [await boxOf(title), await boxOf(message)];

    expect([over.height, under.top - over.bottom]).toStrictEqual([20, 2]);
  });

  test("the sign is 20 px, level with the first line, 16 px from the start and 12 px before the words", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/warning"));
    const root = await boxOf(partOf(page, "root"));
    const sign = await boxOf(partOf(page, "indicator"));
    const drawn = await boxOf(partOf(page, "indicator").locator("svg"));
    const words = await boxOf(partOf(page, "words"));

    expect([sign.width, sign.height, drawn.width, drawn.height]).toStrictEqual([
      20, 20, 20, 20,
    ]);
    // The edge of the box is 1 px.
    expect([
      sign.left - root.left,
      sign.top - words.top,
      words.left - sign.right,
    ]).toStrictEqual([17, 0, 12]);
  });

  test("the app's own icon stands where the sign does, at 20 px, in the color of the sign", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/with-icon"));
    const icon = partOf(page, "indicator").locator("svg");
    const words = await boxOf(partOf(page, "words"));
    const drawn = await boxOf(icon);

    await expect(partOf(page, "indicator")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await expect(icon).toHaveCSS(
      "color",
      await colorOf(page, "muted-foreground"),
    );
    expect([
      drawn.width,
      drawn.height,
      drawn.top - words.top,
      words.left - drawn.right,
    ]).toStrictEqual([20, 20, 0, 12]);
  });

  test("the button that closes is a square of 32 px with a corner of 10 px and a cross of 16 px, 8 px from the end, 12 px after the action, its middle on the first line's", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/warning"));
    const close = closeOf(page);
    const root = await boxOf(partOf(page, "root"));
    const body = await boxOf(partOf(page, "body"));
    const title = await boxOf(partOf(page, "title"));
    const box = await boxOf(close);
    const cross = await boxOf(partOf(page, "icon"));

    await expect(close).toHaveCSS("border-radius", "10px");
    await expect(close).toHaveCSS("cursor", "pointer");
    await expect(partOf(page, "icon")).toHaveCSS("stroke-width", "1.5px");
    await expect(partOf(page, "icon").locator("path")).toHaveCSS(
      "vector-effect",
      "non-scaling-stroke",
    );
    expect([box.width, box.height, cross.width, cross.height]).toStrictEqual([
      32, 32, 16, 16,
    ]);
    // The edge of the box is 1 px.
    expect([
      root.right - box.right,
      box.left - body.right,
      (box.top + box.bottom) / 2 - (title.top + title.bottom) / 2,
    ]).toStrictEqual([9, 12, 0]);
  });
});

test.describe("the action", () => {
  test("stands at the end of the first line where the banner has 448 px for what it holds, 16 px after the words, its middle on the line's", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/warning"));
    const root = await boxOf(partOf(page, "root"));
    const words = await boxOf(partOf(page, "words"));
    const title = await boxOf(partOf(page, "title"));
    const action = await boxOf(page.getByRole("button", { name: "Gia hạn" }));

    expect(root.width).toBe(576);
    expect([
      action.height,
      action.left - words.right,
      (action.top + action.bottom) / 2 - (title.top + title.bottom) / 2,
    ]).toStrictEqual([32, 16, 0]);
    // Its margins take back what it is taller than the line: the title, the message and no more.
    expect(root.height).toBe(68);
  });

  test("stands under the words, 12 px, in a card narrower than that, though the screen is wide", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/in-a-card"));
    const root = await boxOf(partOf(page, "root"));
    const words = await boxOf(partOf(page, "words"));
    const action = await boxOf(page.getByRole("button", { name: "Nâng cấp" }));

    expect(page.viewportSize()?.width).toBe(1280);
    expect(root.width).toBeLessThan(448);
    expect([action.top - words.bottom, action.left - words.left]).toStrictEqual(
      [12, 0],
    );
    // One line, the action under it, and the room and the edge around them.
    expect(root.height).toBe(90);
  });

  test("moves under the words when the banner's own width falls under 448 px for what it holds, and back", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/warning"));
    const root = partOf(page, "root");
    const words = partOf(page, "words");
    const action = page.getByRole("button", { name: "Gia hạn" });

    // 448 px for what it holds, 16 px of room at each side and an edge of 1 px.
    await root.evaluate((node: Element) => {
      node.setAttribute("style", "width: 482px");
    });
    const [beside, at] = [await boxOf(words), await boxOf(action)];

    expect(at.top).toBeLessThan(beside.bottom);

    await root.evaluate((node: Element) => {
      node.setAttribute("style", "width: 481px");
    });
    const [over, under] = [await boxOf(words), await boxOf(action)];

    expect(under.top - over.bottom).toBe(12);
  });

  test("with another, stands 8 px from it on one line, the last at the end of the body", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/two-actions"));
    const body = await boxOf(partOf(page, "body"));
    const first = await boxOf(page.getByRole("button", { name: "Thử lại" }));
    const last = await boxOf(page.getByRole("button", { name: "Sao chép" }));

    expect([
      last.left - first.right,
      last.top - first.top,
      body.right - last.right,
    ]).toStrictEqual([8, 0, 0]);
  });

  test("three too long for half of the line wrap at its end, from the end, 8 px apart, and leave the words the other half", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/three-actions"));
    const body = await boxOf(partOf(page, "body"));
    const words = await boxOf(partOf(page, "words"));
    const held = await boxOf(partOf(page, "action"));
    const first = await boxOf(page.getByRole("button", { name: "Thử lại" }));
    const under = await boxOf(
      page.getByRole("button", { name: "Bỏ các mục chờ" }),
    );

    expect(held.width).toBe(body.width / 2);
    expect(words.width).toBe(body.width / 2 - 16);
    expect([
      body.right - first.right,
      body.right - under.right,
      under.top - first.bottom,
    ]).toStrictEqual([0, 0, 8]);
  });

  test("three in a card narrower than 448 px stand under the words, from their start, and wrap 8 px apart", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "banner/three-actions-in-a-card"),
    );
    const words = await boxOf(partOf(page, "words"));
    const first = await boxOf(
      page.getByRole("button", { name: "Sao chép nội dung" }),
    );
    const second = await boxOf(page.getByRole("button", { name: "Thử lại" }));
    const under = await boxOf(
      page.getByRole("button", { name: "Bỏ các mục chờ" }),
    );

    expect([
      first.top - words.bottom,
      first.left - words.left,
      second.left - first.right,
      under.left - words.left,
      under.top - first.bottom,
    ]).toStrictEqual([12, 0, 8, 0, 8]);
  });

  for (const [layout, edge] of [
    ["", 1],
    ["strip-", 0],
  ] as const) {
    test(`stands under the words of ${layout}warning at 320 px, each button 44 px, and the one that closes 4 px from the end @coarse`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `banner/${layout}warning`));
      const root = await boxOf(partOf(page, "root"));
      const words = await boxOf(partOf(page, "words"));
      const body = await boxOf(partOf(page, "body"));
      const action = await boxOf(page.getByRole("button", { name: "Gia hạn" }));
      const close = await boxOf(closeOf(page));

      expect([
        action.top - words.bottom,
        action.left - words.left,
        action.height,
      ]).toStrictEqual([12, 0, 44]);
      expect([
        close.width,
        close.height,
        root.right - close.right,
        close.left - body.right,
        close.top - root.top,
      ]).toStrictEqual([44, 44, 4 + edge, 8, edge]);
    });
  }

  test("at the end of the line of a wide banner under a coarse pointer, is 44 px with its middle on the line's @coarse", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 640, width: 900 });
    await open(page, addressOf("jade", "light", "banner/strip"));
    const root = await boxOf(partOf(page, "root"));
    const message = await boxOf(partOf(page, "message"));
    const action = await boxOf(page.getByRole("button", { name: "Upgrade" }));

    expect([
      action.height,
      (action.top + action.bottom) / 2 - (message.top + message.bottom) / 2,
      root.height,
    ]).toStrictEqual([44, 0, 45]);
  });
});

test.describe("the button that closes", () => {
  test("pressed with a pointer, takes the banner out of the page, as the app says", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/warning"));

    await closeOf(page).click();

    await expect(page.getByText("Đã đóng")).toBeVisible();
    await expect(partOf(page, "root")).toHaveCount(0);
  });

  for (const key of ["Enter", "Space"]) {
    test(`is reached by Tab after the action, and pressed by ${key}`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "banner/destructive"));

      await pressTab(page);

      await expect(page.getByRole("button", { name: "Thử lại" })).toBeFocused();

      await pressTab(page);

      await expect(closeOf(page)).toBeFocused();

      await page.keyboard.press(key);

      await expect(page.getByText("Đã đóng")).toBeVisible();
    });
  }

  test("is not pressed by Escape, and the banner takes no focus itself", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/destructive"));

    await expect(partOf(page, "root")).not.toHaveAttribute("tabindex");

    await pressTab(page);
    await pressTab(page);
    await page.keyboard.press("Escape");

    await expect(closeOf(page)).toBeFocused();
    await expect(partOf(page, "root")).toBeVisible();
  });

  test("gives under a press, to a scale of 0.97, and not with reduced motion", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/success"));
    const close = closeOf(page);

    await close.hover();
    await page.mouse.down();

    await expect(close).toHaveCSS("scale", "0.97");

    await page.mouse.move(0, 0);
    await page.mouse.up();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await close.hover();
    await page.mouse.down();

    await expect(close).toHaveCSS("scale", "none");
  });

  test("offers the example's banner again once it is closed", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/closed"));

    await page.getByRole("button", { name: "Close" }).click();

    await expect(partOf(page, "root")).toHaveCount(0);

    await page.getByRole("button", { name: "Show it again" }).click();

    await expect(page.getByText("The link expires soon")).toBeVisible();
  });
});

test.describe("in forced colors", () => {
  for (const variant of ["success", "warning", "destructive"] as const) {
    test(`${variant}: the edge of a box, transparent at rest, is drawn, and the edge under a strip still is`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `banner/${variant}`));
      const box = partOf(page, "root");

      await expect(box).toHaveCSS("border-top-color", TRANSPARENT);

      await forceColors(page);

      await expect(box).not.toHaveCSS("border-top-color", TRANSPARENT);
      await expect(box).toHaveCSS("border-top-width", "1px");

      await page.emulateMedia({ forcedColors: "none" });
      await open(page, addressOf("jade", "light", `banner/strip-${variant}`));
      const strip = partOf(page, "root");

      await expect(strip).toHaveCSS(
        "border-bottom-color",
        await colorOf(page, "border"),
      );

      await forceColors(page);

      await expect(strip).not.toHaveCSS("border-bottom-color", TRANSPARENT);
      await expect(strip).toHaveCSS("border-bottom-width", "1px");
    });
  }
});

test.describe("its words", () => {
  test("with stacked accents wrap, and no line cuts a mark", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/stacked-accents"));
    const title = partOf(page, "title");
    const message = await boxOf(partOf(page, "message"));

    await expect(title).toHaveCSS("overflow", "visible");
    await expect(partOf(page, "words")).toHaveCSS("overflow", "visible");
    await expect(partOf(page, "body")).toHaveCSS("overflow", "visible");
    await expect(partOf(page, "root")).toHaveCSS("overflow", "visible");
    expect(message.height).toBeGreaterThan(20);

    const measured = await title.evaluate((node: Element) => {
      const style = getComputedStyle(node);
      const pen = document.createElement("canvas").getContext("2d");
      if (pen === null) {
        return { ink: Number.NaN, line: 0 };
      }
      pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const text = pen.measureText("ẤỄỖỰ");
      return {
        ink: text.actualBoundingBoxAscent + text.actualBoundingBoxDescent,
        line: Number(style.lineHeight.replace("px", "")),
      };
    });

    // At weight 600 the marks over Ấ and under Ự are 1 px taller than
    // the line together. Nothing clips them: they stand in the 2 px
    // between the title and the message, and in the room over the title.
    expect(measured.ink).toBeGreaterThan(measured.line - 2);
    expect(measured.ink).toBeLessThanOrEqual(measured.line + 2);
  });

  test("break a word longer than its line, inside the banner, which stays in its column", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/long-word"));
    const root = partOf(page, "root");
    const message = partOf(page, "message");

    const held = await root.evaluate((node: Element) => ({
      inColumn: node.getBoundingClientRect().width,
      scrolls: node.scrollWidth - node.clientWidth,
    }));
    const [box, close] = [await boxOf(message), await boxOf(closeOf(page))];

    expect(held).toStrictEqual({ inColumn: 256, scrolls: 0 });
    expect(box.height).toBeGreaterThan(40);
    expect(box.right).toBeLessThanOrEqual(close.left);
  });
});

test.describe("what a screen reader is told", () => {
  test("of a banner that appears with announce: its title, then its message, at once, in the announcer's region, and the focus stays", async ({
    page,
  }: Fixtures) => {
    await page.clock.install();
    await open(page, addressOf("jade", "light", "banner/announced"));
    const save = page.getByRole("button", { name: "Save" });

    // By the keyboard, so that the button has the focus in every engine:
    // Safari on a Mac gives a button that the pointer presses none.
    await save.press("Enter");

    await expect(page.getByText("Not saved", { exact: true })).toBeVisible();
    await expect(partOf(page, "root")).not.toHaveAttribute("role");
    await expect(page.locator("body > [data-gom-announcer]")).toHaveCount(2);

    await page.clock.runFor(200);

    expect([
      await saidIn(page, "assertive"),
      await saidIn(page, "polite"),
    ]).toStrictEqual([
      [
        "Not saved The connection was lost. Your changes are still on this device.",
      ],
      [],
    ]);
    await expect(save).toBeFocused();
    expect(await violationsOf(page)).toStrictEqual([]);
  });

  test("of a banner with announce that the server drew: nothing, though the announcer's regions are in the page for what comes later", async ({
    page,
  }: Fixtures) => {
    await page.clock.install();
    await open(page, addressOf("jade", "light", "banner/announced-at-load"));

    await expect(page.getByText("Đã lưu thay đổi.")).toBeVisible();
    await expect(page.locator("body > [data-gom-announcer]")).toHaveCount(2);

    await page.clock.runFor(1000);

    expect([
      await saidIn(page, "assertive"),
      await saidIn(page, "polite"),
    ]).toStrictEqual([[], []]);
  });

  test("of the sign: nothing, and of the title: a paragraph, no heading", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "banner/destructive"));

    await expect(partOf(page, "indicator")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await expect(page.locator("figure").getByRole("heading")).toHaveCount(0);
    await expect(
      page.locator("figure").locator("[role='status'], [role='alert']"),
    ).toHaveCount(0);
  });
});

test.describe("the rules of axe", () => {
  for (const name of [
    "closed",
    "strip",
    "with-action",
    "with-icon",
    "three-actions",
  ]) {
    test(`hold on ${name}, with its banner in the page`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `banner/${name}`));
      await expect(partOf(page, "root")).toBeVisible();

      expect(await violationsOf(page)).toStrictEqual([]);
    });
  }
});
