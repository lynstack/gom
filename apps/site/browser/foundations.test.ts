/**
 * The pictures of the pages of the foundations: what a page states in
 * words and in a table, drawn from the same sources: the theme's file,
 * the library's own classes, and the recipes.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  colorOf,
  open,
  overflowOf,
  test,
  tintOf,
  violationsOf,
} from "./site.ts";
import { TYPEFACE } from "./engines.ts";
import { docOf } from "./pages.ts";
import { expect } from "@playwright/test";
import { readFileSync } from "node:fs";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The pages of the foundations that hold a picture. */
const WITH_PICTURES = [
  "color",
  "typography",
  "size-and-shape",
  "motion",
  "states",
];

/** The picture of the page that is named `name`. */
function figureOf(page: Page, name: string): Locator {
  return page.locator(`figure[data-figure="${name}"]`);
}

/** What the file of `theme` gives `token` in each color scheme, light first, as it is written. */
function writtenIn(theme: string, token: string): readonly string[] {
  const sheet = readFileSync(
    new URL(`../../../packages/core/themes/${theme}.css`, import.meta.url),
    "utf8",
  );
  return sheet
    .split(`--${token}: `)
    .slice(1)
    .map((after: string) => after.slice(0, after.indexOf(";")));
}

/** A length that the browser computed, `14px`, as its number of px. */
function pxOf(length: string): number {
  return Number(length.replace("px", ""));
}

/** The share of full light of one of the red, green and blue of a screen, 0 to 255, as WCAG computes it. */
function lightOf(byte: number): number {
  const share = byte / 255;
  return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
}

/** How light a color is, as WCAG defines it, from its red, green and blue as a screen has them. */
function luminanceOf(bytes: readonly number[]): number {
  const [red = 0, green = 0, blue = 0] = bytes;
  return (
    0.2126 * lightOf(red) + 0.7152 * lightOf(green) + 0.0722 * lightOf(blue)
  );
}

/** The text of the page and what it is drawn on, each as the red, green and blue that a canvas fills with it. */
async function pageColors(page: Page): Promise<readonly (readonly number[])[]> {
  const filled = await page.evaluate(() => {
    const style = getComputedStyle(document.body);
    return [style.color, style.backgroundColor].map((color: string) => {
      const canvas = document.createElement("canvas").getContext("2d");
      if (canvas === null) {
        return "";
      }
      canvas.fillStyle = color;
      canvas.fillRect(0, 0, 1, 1);
      return canvas.getImageData(0, 0, 1, 1).data.join(" ");
    });
  });
  return filled.map((bytes: string) => bytes.split(" ").map(Number));
}

/** A CSS property of what `locator` finds, as the browser computes it. */
async function styleOf(
  locator: Readonly<Locator>,
  property: string,
): Promise<string> {
  const value = await locator.evaluate(
    (node: Element, name: string) =>
      getComputedStyle(node).getPropertyValue(name),
    property,
  );
  return value;
}

for (const name of WITH_PICTURES) {
  for (const [theme, scheme] of PAGES) {
    test(`the page of ${name} fails no rule of axe in ${theme} ${scheme}, and has one heading`, async ({
      page,
    }: Fixtures) => {
      await open(page, docOf(theme, `foundations/${name}`, scheme));

      await expect(page.locator("figure[data-figure]").first()).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      expect(await violationsOf(page)).toStrictEqual([]);
    });
  }

  test(`the page of ${name} fits a phone with its pictures @coarse`, async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("violet", `foundations/${name}`, "dark"));

    await expect(page.locator("figure[data-figure]").first()).toBeVisible();
    expect(await overflowOf(page.locator("html"))).toBe(0);
  });
}

test.describe("the colors", () => {
  test("show a swatch for every token, in the color that the theme gives it, with its value as the theme's file writes it for the color scheme of the page", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("violet", "foundations/color"));
    const tokens = figureOf(page, "color-tokens");
    const primary = tokens.locator('[data-token="primary"]');
    const [light = "", dark = ""] = writtenIn("violet", "primary");

    // A fill stands with the token that is drawn on it: 31 tokens, of
    // which 11 are drawn on another.
    await expect(tokens.locator("[data-token]")).toHaveCount(20);
    await expect(primary.locator("> span").first()).toHaveCSS(
      "background-color",
      await colorOf(page, "primary"),
    );
    await expect(primary.locator("> span").first()).toHaveCSS(
      "color",
      await colorOf(page, "primary-foreground"),
    );
    await expect(primary).toContainText(`--primary${light}`);
    await expect(primary).toContainText("--primary-foreground");
    await expect(primary.getByText(dark, { exact: true })).toBeHidden();

    await open(page, docOf("violet", "foundations/color", "dark"));

    await expect(primary.getByText(dark, { exact: true })).toBeVisible();
    await expect(primary.getByText(light, { exact: true })).toBeHidden();
  });

  test("give the measured contrast of each pair, which is what the browser measures of the two colors, and at least what the pair must have", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "foundations/color", "dark"));
    const pairs = figureOf(page, "color-contrast").locator("[data-pair]");
    const written = await pairs.evaluateAll((all: readonly Element[]) =>
      all.map((pair: Element) => {
        const said = [...pair.querySelectorAll("span")]
          .filter((one: Element) => one.getClientRects().length > 0)
          .map((one: Element) => one.textContent)
          .join(" ");
        const found = /(?<ratio>[\d.]+):1\s+of (?<least>[\d.]+):1/u.exec(said);
        return [
          Number(found?.groups?.["ratio"]),
          Number(found?.groups?.["least"]),
        ];
      }),
    );

    expect(written.length).toBeGreaterThan(40);
    for (const [ratio = 0, least = 0] of written) {
      expect(least === 4.5 || least === 3).toBe(true);
      expect(ratio).toBeGreaterThanOrEqual(least);
    }
    // The page's text on the page: what a canvas fills with the two
    // colors, measured as WCAG defines the contrast of two colors.
    const colors = await pageColors(page);
    const lights = colors
      .map((bytes: readonly number[]) => luminanceOf(bytes))
      .toSorted((one: number, other: number) => other - one);
    const measured = ((lights[0] ?? 0) + 0.05) / ((lights[1] ?? 0) + 0.05);
    const shown = await pairs
      .filter({ hasText: "foreground on background" })
      .first()
      .locator("span.font-medium span:visible")
      .textContent();

    const said = Number(shown?.replace(":1", ""));

    expect(Math.abs(said - measured)).toBeLessThan(0.1);
  });

  for (const scheme of ["light", "dark"] as const) {
    test(`show each theme in light and in dark side by side, whatever the theme of the page, in a ${scheme} page`, async ({
      page,
    }: Fixtures) => {
      await open(page, docOf("jade", "foundations/color", scheme));
      const looks = figureOf(page, "themes-compared").locator("[data-look]");
      const grounds = await looks.evaluateAll((all: readonly Element[]) =>
        all.map((look: Element) => getComputedStyle(look).backgroundColor),
      );
      const own = looks.and(page.locator(`[data-look="jade ${scheme}"]`));

      await expect(looks).toHaveCount(4);
      expect(new Set(grounds).size).toBe(4);
      // The look of the page's own theme and color scheme is the page's,
      // and no other is.
      await expect(own).toHaveCSS(
        "background-color",
        await colorOf(page, "background"),
      );
      expect(
        grounds.filter(
          (ground: string) => ground === grounds[scheme === "light" ? 0 : 1],
        ),
      ).toHaveLength(1);
    });
  }
});

test.describe("the type", () => {
  test("is set in the typeface of the library, each step at the size, the line and the weight that it states", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "foundations/typography"));
    const steps = figureOf(page, "type-scale").getByRole("listitem");
    const stated = await steps.evaluateAll((all: readonly Element[]) =>
      all.map((step: Element) => {
        const sample = step.querySelector("[lang=vi]") ?? step;
        const style = getComputedStyle(sample);
        return [
          step.querySelector(".font-mono")?.textContent,
          `${style.fontSize} / ${style.lineHeight} · ${style.fontWeight}`,
          style.fontFamily,
        ];
      }),
    );

    expect(stated).toHaveLength(7);
    for (const [states, has, family] of stated) {
      // `20px / 28px · 600` is stated as `20 / 28 px · 600`.
      expect(has?.replace("px /", " /").replace("px ·", " px ·")).toBe(states);
      expect(family).toMatch(TYPEFACE);
    }
    await expect(
      figureOf(page, "type-specimen").locator("[lang=vi]"),
    ).toHaveCount(3);
  });
});

test.describe("the sizes and the corners", () => {
  test("are drawn to scale: each height and each corner is what it states, in px", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "foundations/size-and-shape"));
    const heights = figureOf(page, "control-sizes").locator("[data-height]");
    const corners = figureOf(page, "corners").locator("[data-corner]");
    const tall = await heights.evaluateAll((all: readonly Element[]) =>
      all.map((one: Element) => [
        `${one.querySelector("span span")?.getBoundingClientRect().height} px`,
        one.textContent,
      ]),
    );
    const round = await corners.evaluateAll((all: readonly Element[]) =>
      all.map((one: Element) => [
        getComputedStyle(one.firstElementChild ?? one).borderTopLeftRadius,
        one.textContent,
      ]),
    );
    const target = figureOf(page, "touch-target").locator("div > span").first();
    const outer = await target.boundingBox();
    const inner = await target.locator("span").boundingBox();

    expect(
      tall.map(([height = ""]: readonly string[]) => height),
    ).toStrictEqual(["28 px", "32 px", "36 px", "40 px", "48 px"]);
    expect(
      round.map(([radius = ""]: readonly string[]) => pxOf(radius)),
    ).toStrictEqual([4, 8, 10, 12, 14, 16, 20, 24]);
    // Each says what it is drawn at.
    for (const [drawn = "", says = ""] of tall) {
      expect(says).toContain(drawn);
    }
    for (const [drawn = "", says = ""] of round) {
      expect(says).toContain(`${pxOf(drawn)} px`);
    }
    expect(outer?.width).toBe(44);
    expect(inner?.width).toBe(32);
  });
});

test.describe("the motion", () => {
  test("stands still until a reader asks, then plays the library's own animation, and plays it again at each press", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "foundations/motion"));
    const tile = figureOf(page, "motion-samples").locator(
      '[data-motion="animate-sheet-in"]',
    );
    const box = tile.locator("[data-played]");

    expect(await styleOf(box, "animation-name")).toBe("none");

    await tile.getByRole("button", { name: /^Replay/u }).click();

    await expect(box).toHaveAttribute("data-played", "1");
    expect(await styleOf(box, "animation-name")).toBe("gom-sheet-in");
    expect(await styleOf(box, "animation-duration")).toBe("0.28s");

    await tile.getByRole("button", { name: /^Replay/u }).press("Enter");

    await expect(box).toHaveAttribute("data-played", "2");
  });

  test("does not move with reduced motion: the animation ends as it starts", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, docOf("jade", "foundations/motion"));
    const tile = figureOf(page, "motion-samples").locator(
      '[data-motion="animate-spinner"]',
    );

    await tile.getByRole("button", { name: /^Replay/u }).click();
    const box = tile.locator("[data-played]");
    const lasts = await styleOf(box, "animation-duration");

    await expect(box).toHaveAttribute("data-played", "1");
    expect(Number(lasts.replace("s", ""))).toBeLessThan(0.001);
    expect(await styleOf(box, "animation-iteration-count")).toBe("1");
  });
});

test.describe("the states", () => {
  test("show a button in each state as its recipe draws it, with no pointer on it: hovered, focused and pressed", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "foundations/states"));
    const states = figureOf(page, "control-states");
    const buttonIn = (state: string): Locator =>
      states.locator(`[data-state="${state}"] button`).first();

    await expect(states.locator("[data-state]")).toHaveCount(10);
    await expect(buttonIn("Rest")).toHaveCSS(
      "background-color",
      await colorOf(page, "primary"),
    );
    await expect(buttonIn("Hover")).toHaveCSS(
      "background-color",
      await tintOf(page, "primary", 90),
    );
    await expect(buttonIn("Focus")).toHaveCSS("outline-width", "2px");
    await expect(buttonIn("Focus")).toHaveCSS(
      "outline-color",
      await colorOf(page, "ring"),
    );
    await expect(buttonIn("Rest")).toHaveCSS("outline-style", "none");
    await expect(buttonIn("Pressed")).toHaveCSS("scale", "0.97");
    await expect(buttonIn("Rest")).toHaveCSS("scale", "none");
    await expect(buttonIn("Loading")).toHaveAttribute("aria-disabled", "true");
    await expect(buttonIn("Disabled")).toBeDisabled();
  });

  test("show a text field focused and invalid, and each control stands still: the focus passes over them all", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "foundations/states"));
    const states = figureOf(page, "control-states");

    await expect(states.locator('li[data-state="Focus"] input')).toHaveCSS(
      "outline-color",
      await colorOf(page, "ring"),
    );
    await expect(states.locator('li[data-state="Invalid"] input')).toHaveCSS(
      "border-top-color",
      await colorOf(page, "destructive"),
    );
    await expect(states.locator("[inert]")).toHaveCount(10);
    // A pointer on a control at rest changes nothing of it: it answers
    // nothing.
    await states.locator('[data-state="Rest"]').first().hover({ force: true });

    await expect(
      states.locator('[data-state="Rest"] button').first(),
    ).toHaveCSS("background-color", await colorOf(page, "primary"));
  });
});
