/**
 * The contract of Spinner, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { PAGES, addressOf, colorOf, open, test } from "./site.ts";
import { NO_TIME } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Each size: its case's word, and its side in px. */
const SIZES = [
  ["size-sm", "Đang kết nối", "14px"],
  ["size-md", "Đang lưu…", "16px"],
  ["size-lg", "Đang kiểm tra thay đổi…", "20px"],
] as const;

/** The word of the busy button of each variant, in the case that draws them all. */
const ON_EACH_FILL = [
  "Đang lưu…",
  "Đang kiểm tra…",
  "Đang xuất tệp…",
  "Đang tải lại…",
  "Đang xóa…",
] as const;

/** The spinner that stands in what shows `word`. */
function spinnerBeside(page: Page, word: string): Locator {
  return page.getByText(word, { exact: true }).locator("svg");
}

/** The color of the words of what is drawn, and of the lines of the svg in it. */
interface Colors {
  readonly lines: string;
  readonly text: string;
}

/** The color of what `drawn` is drawn in, and of the lines of the svg in it. */
async function colorsOf(drawn: Readonly<Locator>): Promise<Colors> {
  const colors = await drawn.evaluate((node: Element) => ({
    lines: getComputedStyle(node.querySelector("svg") ?? node).stroke,
    text: getComputedStyle(node).color,
  }));
  return colors;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("beside a muted word, is drawn in muted-foreground, the color of the word", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "spinner/size-md"));

      await expect(spinnerBeside(page, "Đang lưu…")).toHaveCSS(
        "stroke",
        await colorOf(page, "muted-foreground"),
      );
    });

    test("in a busy button of each variant, is drawn in the color of the button's word", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "spinner/on-each-fill"));

      const colors = await Promise.all(
        ON_EACH_FILL.map(async (word: string) => {
          const one = await colorsOf(page.getByRole("button", { name: word }));
          return one;
        }),
      );

      expect(colors.map((one: Colors) => one.lines)).toStrictEqual(
        colors.map((one: Colors) => one.text),
      );
    });
  });
}

test.describe("its size", () => {
  for (const [name, word, side] of SIZES) {
    test(`${name} is a square of ${side} that does not shrink`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `spinner/${name}`));
      const spinner = spinnerBeside(page, word);

      await expect(spinner).toHaveCSS("width", side);
      await expect(spinner).toHaveCSS("height", side);
      await expect(spinner).toHaveCSS("flex-shrink", "0");
    });
  }

  test("in a badge is 14 px, 4 px before the word, and the badge stays 24 px tall", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "spinner/in-a-badge"));
    const badge = page.getByText("Connecting", { exact: true });

    await expect(badge.locator("svg")).toHaveCSS("width", "14px");
    await expect(badge).toHaveCSS("column-gap", "4px");
    await expect(badge).toHaveCSS("height", "24px");
  });

  test("in a banner is 20 px, as the sign it takes the place of", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "spinner/in-a-banner"));
    const spinner = page.locator('[data-part="indicator"] svg');

    await expect(spinner).toHaveCSS("width", "20px");
    await expect(spinner).toHaveCSS("height", "20px");
  });
});

test.describe("its turn", () => {
  test("lasts 800 ms at an even speed, and goes on for as long as it is shown", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "spinner/size-md"));
    const spinner = spinnerBeside(page, "Đang lưu…");

    await expect(spinner).toHaveCSS("animation-name", "gom-spinner-turn");
    await expect(spinner).toHaveCSS("animation-duration", "0.8s");
    await expect(spinner).toHaveCSS("animation-timing-function", "linear");
    await expect(spinner).toHaveCSS("animation-iteration-count", "infinite");
  });

  test("ends at once with reduced motion, and the ring stands as it is drawn", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, addressOf("jade", "light", "spinner/size-md"));
    const spinner = spinnerBeside(page, "Đang lưu…");

    await expect(spinner).toHaveCSS("animation-iteration-count", "1");
    await expect(spinner).toHaveCSS("animation-duration", NO_TIME);
    await expect(spinner).toHaveCSS("rotate", "none");

    // An animation that has ended, and holds nothing, is no longer among them.
    await expect
      .poll(async () => {
        const left = await spinner.evaluate(
          (node: Element) => node.getAnimations().length,
        );
        return left;
      })
      .toBe(0);
  });
});

test.describe("where an icon was", () => {
  test("in a button, comes when the work starts, as large as the icon, and the button keeps its height", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "spinner/in-a-button"));
    const atRest = page.getByRole("button", { name: "Save changes" });
    const icon = await atRest.evaluate((node: Element) => ({
      button: node.getBoundingClientRect().height,
      side: getComputedStyle(node.querySelector("svg") ?? node).width,
    }));

    await atRest.click();
    const busy = page.getByRole("button", { name: "Saving…" });

    await expect(busy.locator("svg")).toHaveCSS(
      "animation-name",
      "gom-spinner-turn",
    );
    await expect(busy.locator("svg")).toHaveCSS("width", icon.side);
    expect(
      await busy.evaluate(
        (node: Element) => node.getBoundingClientRect().height,
      ),
    ).toBe(icon.button);
  });

  test("in an icon button of md, is 20 px, and the button's name says what is in flight", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "spinner/in-an-icon-button"));

    await page.getByRole("button", { name: "Download", exact: true }).click();
    const busy = page.getByRole("button", { name: "Downloading…" });

    await expect(busy.locator("svg")).toHaveCSS(
      "animation-name",
      "gom-spinner-turn",
    );
    await expect(busy.locator("svg")).toHaveCSS("width", "20px");
    await expect(busy).toHaveAttribute("aria-disabled", "true");
  });
});

test.describe("what a screen reader meets", () => {
  test("is the word alone: the spinner is hidden, and is no image, no progress bar and no status", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "spinner/size-md"));
    const drawn = page.locator("main");

    await expect(spinnerBeside(page, "Đang lưu…")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await expect(drawn.getByRole("img")).toHaveCount(0);
    await expect(drawn.getByRole("progressbar")).toHaveCount(0);
    await expect(drawn.getByRole("status")).toHaveCount(0);
  });
});

test.describe("in forced colors", () => {
  test("is drawn in the color that the text has there", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    await open(page, addressOf("jade", "light", "spinner/size-md"));

    const colors = await colorsOf(page.getByText("Đang lưu…", { exact: true }));

    expect(colors.lines).toBe(colors.text);
  });
});
