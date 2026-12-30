/**
 * The overview of the components: every component as a card under the
 * heading of its group, with a field that filters them while a reader
 * types.
 */
import type { Locator, Page } from "@playwright/test";
import { PAGES, open, overflowOf, test, violationsOf } from "./site.ts";
import { expect } from "@playwright/test";
import { readdirSync } from "node:fs";
import { saidOn } from "./pages.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The groups of the components, in the order of the navigation. */
const GROUPS = [
  "Actions",
  "Forms",
  "Feedback",
  "Overlays",
  "Data display",
  "Navigation",
];

/** How many components there are: each has a page of docs of its own. */
const COMPONENTS = readdirSync(
  new URL("../../../docs/components", import.meta.url),
).filter((file: string) => file.endsWith(".md")).length;

/** The cards that are in sight: the links of their names, in their order. */
function cardsOn(page: Page): Locator {
  return page.getByRole("main").getByRole("article").getByRole("link");
}

/** The field that filters the cards. */
function filterOf(page: Page): Locator {
  return page.getByRole("searchbox", { name: "Filter components" });
}

for (const [theme, scheme] of PAGES) {
  test(`the overview fails no rule of axe in ${theme} ${scheme}`, async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      `/${theme}/components${scheme === "dark" ? "?scheme=dark" : ""}`,
    );

    await expect(page.getByRole("heading", { level: 1 })).toHaveText([
      "All components",
    ]);
    expect(await violationsOf(page)).toStrictEqual([]);
  });
}

test.describe("the overview of the components", () => {
  test("is where the header's link to the components leads, and the first entry of their navigation", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");

    await page
      .getByRole("navigation", { exact: true, name: "Site" })
      .getByRole("link", { exact: true, name: "Components" })
      .click();

    await expect(page).toHaveURL(/\/jade\/components$/u);
    await expect(
      page
        .getByRole("navigation", { exact: true, name: "Pages" })
        .getByRole("link", { exact: true, name: "All components" }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      page
        .getByRole("navigation", { exact: true, name: "Site" })
        .getByRole("link", { exact: true, name: "Components" }),
    ).toHaveAttribute("aria-current", "true");
  });

  test("shows every component under the heading of its group, in the order of the navigation, each with what it is in a sentence", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/components");
    const main = page.getByRole("main");
    const inNavigation = await page
      .getByRole("navigation", { exact: true, name: "Pages" })
      .getByRole("link")
      .allTextContents();

    await expect(main.getByRole("heading", { level: 2 })).toHaveText(
      GROUPS.map((group: string) => new RegExp(`^${group}\\s*\\d+$`, "u")),
    );
    expect(await cardsOn(page).allTextContents()).toStrictEqual(
      inNavigation.slice(1),
    );
    await expect(
      main.getByRole("region", { name: /^Actions/u }).getByRole("article"),
    ).toHaveCount(5);
    // What a page says first is Markdown: a link in it is shown as its
    // words.
    await expect(main).not.toContainText("](");
  });

  test("a card is one link to the page of its component, over a picture of it that answers nothing", async ({
    page,
  }: Fixtures) => {
    await open(page, "/violet/components");
    const card = page.getByRole("article").filter({ hasText: "ToggleButton" });

    await expect(card.getByRole("link")).toHaveCount(1);
    await expect(card.getByRole("button")).toHaveCount(0);
    await expect(card.locator("[inert] button").first()).toBeVisible();

    // The link lies over the picture: a press on it goes to the page.
    await card.locator("[inert]").click({ force: true });

    await expect(page).toHaveURL(/\/violet\/docs\/components\/toggle-button$/u);
  });

  test("shows an overlay open and standing still, where its example is a button alone", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/components");
    const menu = page.getByRole("article").filter({
      has: page.getByRole("link", { exact: true, name: "Menu" }),
    });

    await expect(menu.locator("[inert]").first()).toContainText("Duplicate");
    await expect(page.getByRole("menu")).toHaveCount(0);
  });
});

test.describe("the filter of the overview", () => {
  test("keeps the components whose name or description holds what is typed, with their groups alone, and says how many", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/components");
    const main = page.getByRole("main");

    await expect(main.locator("[data-count]")).toHaveText(
      `${COMPONENTS} components`,
    );

    await filterOf(page).fill("button");

    await expect(cardsOn(page).first()).toHaveText("Button");
    await expect(cardsOn(page)).toContainText(["IconButton", "ToggleButton"]);
    await expect(
      main.getByRole("heading", { level: 2, name: /^Navigation/u }),
    ).toHaveCount(0);
    const found = await cardsOn(page).count();
    await expect(main.locator("[data-count]")).toHaveText(
      `${found} components`,
    );
    await expect
      .poll(async () => {
        const said = await saidOn(page);
        return said.at(-1);
      })
      .toBe(`${found} components`);

    // By its name in any case, and with nothing else left in sight.
    await filterOf(page).fill("TOAST");

    await expect(cardsOn(page)).toHaveText(["Toast"]);
    await expect(main.locator("[data-count]")).toHaveText("1 component");
  });

  test("says when nothing matches, and gives the way back to every card", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/components");

    await filterOf(page).fill("carousel");

    await expect(cardsOn(page)).toHaveCount(0);
    await expect(page.getByRole("main")).toContainText(
      "No component matches “carousel”",
    );
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(0);

    await page.getByRole("button", { name: "Clear the filter" }).click();

    await expect(cardsOn(page)).toHaveCount(COMPONENTS);
    await expect(filterOf(page)).toHaveValue("");
  });

  test("fits a phone, where the cards stand one over the other @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/components?scheme=dark");

    await filterOf(page).fill("textarea");

    await expect(cardsOn(page).first()).toHaveText("Textarea");
    expect(await overflowOf(page.locator("html"))).toBe(0);
  });
});
