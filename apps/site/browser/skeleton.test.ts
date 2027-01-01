/**
 * The contract of Skeleton, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, forceColors, pressTab } from "./engines.ts";
import { PAGES, addressOf, colorOf, open, test } from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** A box that stands for a control of each size: its least height and its corner, and its height under a coarse pointer. */
const BOXES = [
  ["sm", "32px", "10px", "44px"],
  ["md", "40px", "12px", "44px"],
  ["lg", "48px", "14px", "48px"],
] as const;

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** The skeletons of the case that the page draws. */
function skeletons(page: Page): Locator {
  return page.locator('main span[aria-hidden="true"]');
}

/** The color that the browser computes for `color`, a system color among them. */
async function computed(page: Page, color: string): Promise<string> {
  const read = await page.evaluate((named: string) => {
    const probe = document.createElement("span");
    probe.style.color = named;
    document.body.append(probe);
    const { color: found } = getComputedStyle(probe);
    probe.remove();
    return found;
  }, color);
  return read;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("a box is filled with accent, with an edge 1 px wide that is not seen", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "skeleton/box"));
      const box = skeletons(page);

      await expect(box).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await expect(box).toHaveCSS("border-top-width", "1px");
      await expect(box).toHaveCSS("border-top-color", TRANSPARENT);
    });

    test("a line is filled with accent, with no edge", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "skeleton/line"));
      const line = skeletons(page);

      await expect(line).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await expect(line).toHaveCSS("border-top-width", "0px");
    });
  });
}

test.describe("a line", () => {
  test("is as tall as a line of the text it stands in, at each size of text", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "skeleton/lines-of-each-size"));

    const paragraphs = await page
      .locator("main p")
      .evaluateAll((drawn: readonly Element[]) =>
        drawn.map(
          (paragraph: Element) => paragraph.getBoundingClientRect().height,
        ),
      );
    const lines = await skeletons(page).evaluateAll(
      (drawn: readonly Element[]) =>
        drawn.map((line: Element) => line.getBoundingClientRect().height),
    );

    // A line of text of 12, 14, 16 and 20 px, each after its skeleton.
    expect(paragraphs).toStrictEqual([16, 16, 20, 20, 24, 24, 28, 28]);
    expect(lines).toStrictEqual([16, 20, 24, 28]);
  });

  test("shows a bar of 60% of its line, in its middle, with a corner of 8 px", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "skeleton/line"));
    const line = skeletons(page);

    await expect(line).toHaveCSS("height", "20px");
    await expect(line).toHaveCSS("clip-path", "inset(20% 0px round 8px)");
    await expect(line).toHaveCSS("display", "block");
  });

  test("fills the width of its place, and is as wide as the app says", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "skeleton/of-a-note"));

    const widths = await page
      .locator("main article p.text-sm")
      .evaluate((paragraph: Element) =>
        [...paragraph.children].map(
          (line: Element) =>
            line.getBoundingClientRect().width /
            paragraph.getBoundingClientRect().width,
        ),
      );

    expect(widths[0]).toBe(1);
    expect(widths[1]).toBe(1);
    expect(widths[2]).toBeCloseTo(2 / 3, 2);
  });
});

test.describe("a box that stands for a control", () => {
  for (const [size, height, corner, coarse] of BOXES) {
    test(`of ${size} is ${height} tall, with a corner of ${corner}`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `skeleton/box-${size}`));
      const box = skeletons(page);

      await expect(box).toHaveCSS("height", height);
      await expect(box).toHaveCSS("border-top-left-radius", corner);
      await expect(box).toHaveCSS("width", "112px");
    });

    test(`of ${size} is ${coarse} tall under a coarse pointer @coarse`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `skeleton/box-${size}`));

      await expect(skeletons(page)).toHaveCSS("height", coarse);
    });
  }

  test("with no size has the height that the app gives it, and a corner of 12 px", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "skeleton/box"));
    const box = skeletons(page);

    await expect(box).toHaveCSS("height", "96px");
    await expect(box).toHaveCSS("width", "160px");
    await expect(box).toHaveCSS("border-top-left-radius", "12px");
  });
});

test.describe("a pill", () => {
  test("has round ends, and is a circle where the app makes it a square", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "skeleton/pill"));

    const shapes = await skeletons(page).evaluateAll(
      (pills: readonly Element[]) =>
        pills.map((pill: Element) => {
          const { height, width } = pill.getBoundingClientRect();
          const corner = Number(
            getComputedStyle(pill).borderTopLeftRadius.replace("px", ""),
          );
          return { height, round: corner >= height / 2, width };
        }),
    );

    expect(shapes).toStrictEqual([
      { height: 24, round: true, width: 72 },
      { height: 40, round: true, width: 40 },
    ]);
  });
});

test.describe("its pulse", () => {
  test("lasts 2 s, eased both ways, and goes on for as long as it is shown", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "skeleton/box"));
    const box = skeletons(page);

    await expect(box).toHaveCSS("animation-name", "gom-skeleton-pulse");
    await expect(box).toHaveCSS("animation-duration", "2s");
    await expect(box).toHaveCSS("animation-timing-function", "ease-in-out");
    await expect(box).toHaveCSS("animation-iteration-count", "infinite");
  });

  test("ends at once with reduced motion, and the skeleton stands at its full fill", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, addressOf("jade", "light", "skeleton/box"));
    const box = skeletons(page);

    await expect(box).toHaveCSS("animation-iteration-count", "1");
    await expect(box).toHaveCSS("animation-duration", NO_TIME);
    await expect(box).toHaveCSS("opacity", "1");
  });
});

test.describe("in forced colors", () => {
  test("a box shows its edge", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "skeleton/box"));
    const box = skeletons(page);

    await expect(box).toHaveCSS("border-top-color", TRANSPARENT);

    await forceColors(page);

    await expect(box).not.toHaveCSS("border-top-color", TRANSPARENT);
  });

  test("a line fills its bar in the color of text, since no edge could follow it", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    await open(page, addressOf("jade", "light", "skeleton/line"));

    await expect(skeletons(page)).toHaveCSS(
      "background-color",
      await computed(page, "CanvasText"),
    );
  });
});

test.describe("what a screen reader meets", () => {
  test("is the words of the app in a part marked busy, and no skeleton", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "skeleton/of-a-list"));
    const list = page.locator("main").getByRole("list");

    await expect(list).toHaveAttribute("aria-busy", "true");
    await expect(list).toHaveText("Loading the devices…");
    await expect(list.locator('span[aria-hidden="true"]')).toHaveCount(12);
  });

  test("is not a control: Tab passes every skeleton by", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "skeleton/of-a-toolbar"));

    await pressTab(page);

    const inTheCase = await page.evaluate(
      () => document.activeElement?.closest("main") !== null,
    );

    expect(inTheCase).toBe(false);
  });
});

test.describe("on its page of the docs", () => {
  test("every skeleton of an example has a width, in a frame that centers what it draws", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/docs/components/skeleton");

    const widths = await page
      .locator("figure .animate-skeleton")
      .evaluateAll((drawn: readonly Element[]) =>
        drawn.map((one: Element) => one.getBoundingClientRect().width > 0),
      );

    expect(widths.length).toBeGreaterThan(0);
    expect(widths).not.toContain(false);
  });
});
