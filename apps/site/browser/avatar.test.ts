/**
 * The contract of Avatar, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { PAGES, addressOf, colorOf, open, test, violationsOf } from "./site.ts";
import { TYPEFACE, forceColors, pressTab } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

const IDENTITIES = [1, 2, 3, 4, 5] as const;

/** Each size: its case, its side, its ring and the size of its initials, in px. */
const SIZES = [
  ["avatar/size-sm", 20, "1px", "10px"],
  ["avatar/size-md", 28, "2px", "12px"],
  ["avatar/size-lg", 40, "2px", "14px"],
] as const;

/** The initials with stacked accents, and the room they have inside the ring, in px. */
const ACCENTS = [
  ["Ấ", 18],
  ["ỄỖ", 24],
  ["ẤỰ", 36],
] as const;

/** The part `name` of the first avatar on the page. */
function partOf(page: Page, name: string): Locator {
  return page.locator(`[data-scope='avatar'][data-part='${name}']`).first();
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

/** The corner of `part`, in px: that of a circle is half of its side at least. */
async function cornerOf(part: Readonly<Locator>): Promise<number> {
  const corner = await part.evaluate((node: Element) =>
    Number(getComputedStyle(node).borderTopLeftRadius.replace("px", "")),
  );
  return corner;
}

/** Where `part` stands on the page. */
async function boxOf(part: Readonly<Locator>): Promise<Box> {
  const box = await part.evaluate((node: Element) => {
    const { bottom, height, left, right, top, width } =
      node.getBoundingClientRect();
    return { bottom, height, left, right, top, width };
  });
  return box;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    for (const identity of IDENTITIES) {
      test(`identity ${identity} rings a circle filled with card in identity-${identity}, 2 px wide, with initials in card-foreground`, async ({
        page,
      }: Fixtures) => {
        await open(
          page,
          addressOf(theme, scheme, `avatar/identity-${identity}`),
        );
        const root = partOf(page, "root");

        await expect(root).toHaveCSS("border-top-width", "2px");
        await expect(root).toHaveCSS(
          "border-top-color",
          await colorOf(page, `identity-${identity}`),
        );
        await expect(root).toHaveCSS(
          "background-color",
          await colorOf(page, "card"),
        );
        await expect(root).toHaveCSS(
          "color",
          await colorOf(page, "card-foreground"),
        );
      });
    }

    test("with no identity, the ring is a plain edge in border", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "avatar/plain"));

      await expect(partOf(page, "root")).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
    });
  });
}

test.describe("in each size", () => {
  for (const [address, side, ring, text] of SIZES) {
    test(`${address} is a circle of ${side} px with a ring of ${ring}, and initials of ${text} in capitals at weight 600`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const root = partOf(page, "root");
      const initials = partOf(page, "fallback");
      const box = await boxOf(root);

      expect([box.width, box.height]).toStrictEqual([side, side]);
      await expect(root).toHaveCSS("border-top-width", ring);
      expect(await cornerOf(root)).toBeGreaterThanOrEqual(side / 2);
      await expect(initials).toHaveCSS("font-size", text);
      await expect(initials).toHaveCSS("font-weight", "600");
      await expect(initials).toHaveCSS("text-transform", "uppercase");
      await expect(initials).toHaveCSS("font-family", TYPEFACE);
    });
  }

  test("the initials stand in the middle of the circle", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "avatar/size-lg"));
    const root = await boxOf(partOf(page, "root"));
    const initials = await boxOf(partOf(page, "fallback"));

    expect(
      Math.abs(
        (initials.left + initials.right) / 2 - (root.left + root.right) / 2,
      ),
    ).toBeLessThanOrEqual(0.5);
    expect(
      Math.abs(
        (initials.top + initials.bottom) / 2 - (root.top + root.bottom) / 2,
      ),
    ).toBeLessThanOrEqual(0.5);
  });

  test("it keeps its size in a row too narrow for the name beside it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "avatar/size-lg"));
    const root = partOf(page, "root");
    await root.evaluate((node: Element) => {
      node.parentElement?.setAttribute("style", "width: 48px");
    });

    const narrowed = await boxOf(root);

    expect(narrowed.width).toBe(40);
  });
});

test.describe("a picture", () => {
  test("takes the place of the initials once it has loaded, and fills the circle inside the ring, cut to it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "avatar/picture"));
    const image = partOf(page, "image");

    await expect(image).toBeVisible();
    await expect(partOf(page, "fallback")).toBeHidden();

    const root = await boxOf(partOf(page, "root"));
    const picture = await boxOf(image);

    expect([
      picture.width,
      picture.height,
      picture.left - root.left,
      picture.top - root.top,
    ]).toStrictEqual([36, 36, 2, 2]);
    await expect(image).toHaveCSS("object-fit", "cover");
    expect(await cornerOf(image)).toBeGreaterThanOrEqual(picture.width / 2);
  });

  test("that fails stays hidden, and the initials stay", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "avatar/picture-failed"));

    await expect(partOf(page, "fallback")).toBeVisible();
    await expect(partOf(page, "fallback")).toHaveText("TP");
    await expect(partOf(page, "image")).toBeHidden();
  });
});

test.describe("the mark", () => {
  test("stands at the lower end, 4 px past the inside of the ring each way, which is 2 px outside the circle, and is not cut", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "avatar/with-mark"));
    const root = await boxOf(partOf(page, "root"));
    const mark = await boxOf(page.locator("[data-part='mark']"));

    expect([mark.right - root.right, mark.bottom - root.bottom]).toStrictEqual([
      2, 2,
    ]);
    expect([mark.width, mark.height]).toStrictEqual([10, 10]);
    await expect(partOf(page, "root")).toHaveCSS("overflow", "visible");
  });
});

test.describe("stacked accents", () => {
  for (const [initials, room] of ACCENTS) {
    test(`${initials} fits the ${room} px inside the ring, and nothing clips it`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "avatar/stacked-accents"));
      const fallback = page
        .locator("[data-part='fallback']")
        .filter({ hasText: new RegExp(`^${initials}$`, "u") });

      const ink = await fallback.evaluate((node: Element) => {
        const style = getComputedStyle(node);
        const pen = document.createElement("canvas").getContext("2d");
        if (pen === null) {
          return { height: Number.NaN, width: Number.NaN };
        }
        pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const text = pen.measureText(node.textContent.toUpperCase());
        return {
          height: text.actualBoundingBoxAscent + text.actualBoundingBoxDescent,
          width: text.actualBoundingBoxLeft + text.actualBoundingBoxRight,
        };
      });

      expect(ink.height).toBeGreaterThan(0);
      expect(ink.height).toBeLessThanOrEqual(room);
      expect(ink.width).toBeLessThanOrEqual(room);
      await expect(fallback).toHaveCSS("overflow", "visible");
    });
  }
});

test.describe("a pile", () => {
  test("lays each avatar 6 px over the end of the one before it, which its fill covers", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "avatar/pile"));
    const roots = page.locator("[data-scope='avatar'][data-part='root']");
    const [first, second, third] = [
      await boxOf(roots.nth(0)),
      await boxOf(roots.nth(1)),
      await boxOf(roots.nth(2)),
    ];

    expect([
      first.right - second.left,
      second.right - third.left,
    ]).toStrictEqual([6, 6]);
    await expect(roots.nth(1)).toHaveCSS(
      "background-color",
      await colorOf(page, "card"),
    );
  });
});

test.describe("what it is not", () => {
  test("a control or an image to a screen reader: it is hidden, Tab passes it by, and its name is the one beside it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "avatar/picture"));

    await expect(partOf(page, "root")).toHaveAttribute("aria-hidden", "true");
    await expect(page.getByRole("img")).toHaveCount(0);
    await expect(page.getByText("Nguyễn Thị Ánh")).toBeVisible();

    await pressTab(page);

    await expect(page.locator("[data-scope='avatar']:focus")).toHaveCount(0);
  });

  test("a color alone: in forced colors every ring is drawn in one color, and the initials still tell apart", async ({
    page,
  }: Fixtures) => {
    await forceColors(page);
    await open(page, addressOf("jade", "light", "avatar/identities"));
    const roots = page.locator("[data-scope='avatar'][data-part='root']");
    const rings = await roots.evaluateAll((nodes: readonly Element[]) =>
      nodes.map((node: Element) => getComputedStyle(node).borderTopColor),
    );

    expect(rings).toHaveLength(6);
    expect(new Set(rings).size).toBe(1);
    await expect(roots.first()).toHaveCSS("border-top-width", "2px");
    await expect(roots.first()).not.toHaveCSS(
      "border-top-color",
      "rgba(0, 0, 0, 0)",
    );
  });
});

test.describe("the rules of axe", () => {
  for (const name of ["beside-a-name", "with-picture", "in-a-list", "pile"]) {
    test(`hold on ${name}`, async ({ page }: Fixtures) => {
      await open(page, addressOf("jade", "light", `avatar/${name}`));
      await expect(partOf(page, "root")).toBeVisible();

      expect(await violationsOf(page)).toStrictEqual([]);
    });
  }
});
