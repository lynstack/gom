/**
 * The contract of AvatarGroup, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  colorOf,
  hasAppeared,
  open,
  test,
  violationsOf,
} from "./site.ts";
import { expect } from "@playwright/test";
import { toPartOfPixel } from "./engines.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Each size: the side of a circle, how far it lies over the one before, and the radius of the hole around it, in px. */
const SIZES = [
  { hole: 11.5, name: "sm", overlap: 4, width: 20 },
  { hole: 15.5, name: "md", overlap: 4, width: 28 },
  { hole: 22, name: "lg", overlap: 7, width: 40 },
] as const;

/** The circles of the group on the page. */
function circlesOf(page: Page): Locator {
  return page.locator("[data-part='item']");
}

/** Where each circle starts and ends, from left to right, in px. */
async function endsOf(
  page: Page,
): Promise<readonly { readonly left: number; readonly right: number }[]> {
  const ends = await circlesOf(page).evaluateAll(
    (circles: readonly Element[]) =>
      circles.map((circle: Element) => {
        const { left, right } = circle.getBoundingClientRect();
        return { left, right };
      }),
  );
  return ends;
}

/** How far the initials of the first avatar reach from the start of its circle, in px. */
async function reachOf(page: Page): Promise<number> {
  const reach = await circlesOf(page)
    .first()
    .evaluate((circle: Element) => {
      const words = document.createRange();
      words.selectNodeContents(
        circle.querySelector("[data-part='fallback']") ?? circle,
      );
      return (
        words.getBoundingClientRect().right -
        circle.getBoundingClientRect().left
      );
    });
  return reach;
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: the number is muted-foreground on card, and the group passes axe`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "avatar-group/with-rest"));
    const rest = page.locator("[data-part='rest']");

    await expect(rest).toHaveText("+3");
    await expect(rest).toHaveCSS(
      "color",
      await colorOf(page, "muted-foreground"),
    );
    await expect(rest).toHaveCSS(
      "background-color",
      await colorOf(page, "card"),
    );
    expect(await violationsOf(page)).toStrictEqual([]);
  });
}

for (const { hole, name, overlap, width } of SIZES) {
  test(`at ${name} each circle is ${width} px and lies ${overlap} px over the one before, whose initials it leaves whole`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", `avatar-group/size-${name}`));
    const ends = await endsOf(page);

    expect(
      ends.map(({ left, right }) => toPartOfPixel(right - left)),
    ).toStrictEqual(ends.map(() => width));
    expect(
      ends
        .slice(1)
        .map(({ left }, at: number) =>
          toPartOfPixel((ends[at]?.right ?? 0) - left),
        ),
    ).toStrictEqual(ends.slice(1).map(() => overlap));

    // What is cut starts where the hole around the next center does.
    const cutFrom = width - overlap + width / 2 - hole;

    // The edge of an M may lose a fifth of a pixel, which nobody sees.
    expect(await reachOf(page)).toBeLessThanOrEqual(cutFrom + 0.2);
  });
}

test("a number of five digits is whole, and its circle grows with it", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "avatar-group/of-thousands"));
  const rest = page.locator("[data-part='rest']");
  const past = await rest.evaluate(
    (node: Element) => node.scrollWidth - node.clientWidth,
  );

  await expect(rest).toHaveText("+12400");
  expect(past).toBe(0);
});

test("in a button it names the button, which opens the names of everyone", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "avatar-group/with-names"));
  await page
    .getByRole("button", { name: "Linh, Duc, Sam and 2 more" })
    .press("Enter");

  await expect(
    page.getByRole("dialog").getByText("Chloe Martin"),
  ).toBeVisible();
  await hasAppeared(page);

  expect(await violationsOf(page)).toStrictEqual([]);
});
