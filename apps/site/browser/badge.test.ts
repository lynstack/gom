/**
 * The contract of Badge, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import { PAGES, addressOf, colorOf, open, test, tintOf } from "./site.ts";
import { TYPEFACE, forceColors, pressTab } from "./engines.ts";
import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Each variant with a fill of its own token: its case's word, and the tokens it is drawn with. */
const FILLED = [
  ["success", "Đã lưu", "success", "success-foreground"],
  ["warning", "Sắp hết hạn", "warning", "warning-foreground"],
] as const;

/** Each variant drawn in its token on a tint of it: its case's word, and the token. */
const TINTED = [
  ["primary", "Chỉ xem", "primary"],
  ["destructive", "Đã xóa", "destructive"],
] as const;

/** Each variant whose edge is not seen at rest. */
const EDGELESS = [
  ["primary", "Chỉ xem"],
  ["success", "Đã lưu"],
  ["warning", "Sắp hết hạn"],
  ["destructive", "Đã xóa"],
] as const;

/** Each badge of the outlined example but the neutral one, with the token of its word. */
const OUTLINED = [
  ["View only", "primary"],
  ["Saved", "success-foreground"],
  ["Expires soon", "warning-foreground"],
  ["Deleted", "destructive"],
] as const;

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** How opaque a badge lays a token under its own color, in percent. */
const TINT = 10;

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("neutral has no fill, an edge 1 px wide in border, and its word in foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "badge/neutral"));
      const badge = page.getByText("Bản nháp", { exact: true });

      await expect(badge).toHaveCSS("background-color", TRANSPARENT);
      await expect(badge).toHaveCSS("border-top-width", "1px");
      await expect(badge).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
      await expect(badge).toHaveCSS("color", await colorOf(page, "foreground"));
    });

    for (const [variant, word, fill, text] of FILLED) {
      test(`${variant} is filled with ${fill}, and its word is in ${text}`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `badge/${variant}`));
        const badge = page.getByText(word, { exact: true });

        await expect(badge).toHaveCSS(
          "background-color",
          await colorOf(page, fill),
        );
        await expect(badge).toHaveCSS("color", await colorOf(page, text));
      });
    }

    for (const [variant, word, token] of TINTED) {
      test(`${variant} is filled with ${token} at 10%, and its word is in ${token}`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `badge/${variant}`));
        const badge = page.getByText(word, { exact: true });

        await expect(badge).toHaveCSS(
          "background-color",
          await tintOf(page, token, TINT),
        );
        await expect(badge).toHaveCSS("color", await colorOf(page, token));
      });
    }

    test("outlined, each has an edge in the color of its word, and neutral one in input", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "badge/outlined"));

      await expect(page.getByText("Draft", { exact: true })).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      for (const [word, token] of OUTLINED) {
        // One badge after the other: each is waited for.
        // oxlint-disable-next-line no-await-in-loop
        await expect(page.getByText(word, { exact: true })).toHaveCSS(
          "border-top-color",
          // oxlint-disable-next-line no-await-in-loop
          await colorOf(page, token),
        );
      }
    });
  });
}

test.describe("its size", () => {
  test("is 24 px tall, a pill, with text of 12 px on an 18 px line at weight 500", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "badge/neutral"));
    const badge = page.getByText("Bản nháp", { exact: true });

    await expect(badge).toHaveCSS("height", "24px");
    await expect(badge).toHaveCSS("padding-left", "8px");
    await expect(badge).toHaveCSS("padding-right", "8px");
    await expect(badge).toHaveCSS("font-size", "12px");
    await expect(badge).toHaveCSS("line-height", "18px");
    await expect(badge).toHaveCSS("font-weight", "500");
    await expect(badge).toHaveCSS("font-family", TYPEFACE);

    const corner = await badge.evaluate((node: Element) =>
      Number(getComputedStyle(node).borderTopLeftRadius.replace("px", "")),
    );

    expect(corner).toBeGreaterThanOrEqual(12);
  });

  test("holds an icon of 14 px, 4 px before the word, and stays 24 px tall", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "badge/with-icon"));
    const badge = page.getByText("Synced", { exact: true });

    await expect(badge).toHaveCSS("height", "24px");
    await expect(badge).toHaveCSS("column-gap", "4px");

    const icon = await badge.evaluate((node: Element) => {
      const outer = node.getBoundingClientRect();
      const inner = node.querySelector("svg")?.getBoundingClientRect();
      return {
        fromStart: (inner?.left ?? 0) - outer.left,
        height: inner?.height,
        width: inner?.width,
      };
    });

    expect(icon).toStrictEqual({ fromStart: 9, height: 14, width: 14 });
  });

  test("a count is never narrower than it is tall, and its digits are each as wide as the others", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "badge/count"));
    const badge = page.getByText("3", { exact: false }).first();

    await expect(badge).toHaveCSS("font-variant-numeric", "tabular-nums");

    const box = await badge.evaluate((node: Element) => {
      const { height, width } = node.getBoundingClientRect();
      return { height, wide: width >= height };
    });

    expect(box).toStrictEqual({ height: 24, wide: true });
  });
});

test.describe("the edge of a variant that shows none at rest", () => {
  for (const [variant, word] of EDGELESS) {
    test(`${variant}: 1 px wide and transparent, and drawn in forced colors`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `badge/${variant}`));
      const badge = page.getByText(word, { exact: true });

      await expect(badge).toHaveCSS("border-top-width", "1px");
      await expect(badge).toHaveCSS("border-top-color", TRANSPARENT);

      await forceColors(page);

      await expect(badge).not.toHaveCSS("border-top-color", TRANSPARENT);
    });
  }
});

test.describe("what it is not", () => {
  test("a control: Tab passes it by, and a pointer over it changes nothing", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "badge/success"));
    const badge = page.getByText("Đã lưu", { exact: true });
    const atRest = await colorOf(page, "success");

    await pressTab(page);

    await expect(badge).not.toBeFocused();

    await badge.hover();

    await expect(badge).toHaveCSS("background-color", atRest);
    await expect(badge).toHaveCSS("cursor", "auto");
    await expect(badge).toHaveCSS("transition-duration", "0s");
  });
});

test.describe("stacked accents", () => {
  test("are held by the line, and nothing clips them", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "badge/stacked-accents"));
    const badge = page.getByText("ẤỄỖỰ ấễỗự", { exact: true });

    await expect(badge).toHaveCSS("overflow", "visible");

    const measured = await badge.evaluate((node: Element) => {
      const style = getComputedStyle(node);
      const pen = document.createElement("canvas").getContext("2d");
      if (pen === null) {
        return { ink: Number.NaN, line: 0 };
      }
      // The `font` shorthand reads as empty beside `tabular-nums`, which it
      // cannot hold, and a canvas then keeps its own 10 px font.
      pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const text = pen.measureText(node.textContent);
      return {
        ink: text.actualBoundingBoxAscent + text.actualBoundingBoxDescent,
        line: Number(style.lineHeight.replace("px", "")),
      };
    });

    expect(measured.ink).toBeGreaterThan(measured.line - 2);
    expect(measured.ink).toBeLessThanOrEqual(measured.line);
  });
});

test.describe("a long label", () => {
  test("wraps, and the badge grows inside its column, with no word cut", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "badge/long-label"));
    const badge = page.getByText(/^Đã xóa khỏi máy chủ sau khi/u);

    const box = await badge.evaluate((node: Element) => ({
      clientWidth: node.clientWidth,
      height: node.getBoundingClientRect().height,
      scrollWidth: node.scrollWidth,
      within:
        node.getBoundingClientRect().width <=
        (node.parentElement?.getBoundingClientRect().width ?? 0),
    }));

    expect(box.height).toBe(42);
    expect(box.scrollWidth).toBe(box.clientWidth);
    expect(box.within).toBe(true);
    await expect(badge).toHaveCSS("white-space", "normal");
  });
});
