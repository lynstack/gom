/**
 * The site as a person reads it: the pages of the docs, with their
 * examples running, the navigation, and the switches of theme and scheme.
 */
import type { Locator, Page } from "@playwright/test";
import { PAGES, colorOf, open, test, violationsOf } from "./site.ts";
import { docAddresses, docOf, readOnEach } from "./pages.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/**
 * In a page: each example that its ground lays out otherwise than its own
 * classes do, as what differs. An example decides how it lays out what it
 * holds, and the ground only places it.
 */
function laidOutByGround(at: string): readonly string[] {
  // What an element decides for what it holds, which nothing inherits.
  // Its `display` is left out: a row turns an inline box into a block.
  const laid = [
    "flex-direction",
    "flex-wrap",
    "justify-content",
    "justify-items",
    "align-content",
    "align-items",
  ];
  return [...document.querySelectorAll("figure > div:first-child > *")]
    .filter(
      // The link to the case's own page lies over the ground.
      (example: Element) => getComputedStyle(example).position !== "absolute",
    )
    .flatMap((example: Element) => {
      // The same element, with the same classes, off the ground.
      const alone = example.cloneNode(false);
      if (!(alone instanceof Element)) {
        return [];
      }
      document.body.append(alone);
      const here = getComputedStyle(example);
      const there = getComputedStyle(alone);
      const found = laid
        .filter(
          (property: string) =>
            here.getPropertyValue(property) !==
            there.getPropertyValue(property),
        )
        .map(
          (property: string) =>
            `${at}: ${property} is ${here.getPropertyValue(property)}, not ${there.getPropertyValue(property)}`,
        );
      alone.remove();
      return found;
    });
}

/** How a key is drawn: what `locator` finds, by each property that Kbd sets. */
async function lookOf(
  locator: Readonly<Locator>,
): Promise<Readonly<Record<string, string>>> {
  const look = await locator.evaluate((node: Element) => {
    const style = getComputedStyle(node);
    return Object.fromEntries(
      [
        "align-items",
        "background-color",
        "border-bottom-color",
        "border-bottom-width",
        "border-radius",
        "color",
        "display",
        "font",
        "height",
        "justify-content",
        "min-width",
        "padding",
        "white-space",
      ].map((name: string) => [name, style.getPropertyValue(name)]),
    );
  });
  return look;
}

/** The link of the navigation beside the page that is named `name`. */
function navLink(page: Page, name: string): ReturnType<Page["getByRole"]> {
  return page
    .getByRole("navigation", { exact: true, name: "Pages" })
    .getByRole("link", { exact: true, name });
}

/**
 * Each word that a table of the page breaks in two where a line ends,
 * in its first column, which names what a row is about, and in the
 * column of what a prop is when left out: a word that is broken is
 * drawn in two boxes.
 */
async function brokenWords(page: Page): Promise<readonly string[]> {
  const broken = await page
    .locator('td:first-child, table:has(th:text-is("Default")) td:nth-child(3)')
    .evaluateAll((cells: readonly Element[]) =>
      cells.flatMap((cell: Element) => {
        const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
        const found: string[] = [];
        for (
          let text = walker.nextNode();
          text !== null;
          text = walker.nextNode()
        ) {
          for (const word of (text.textContent ?? "").matchAll(/\S+/gu)) {
            const range = document.createRange();
            range.setStart(text, word.index);
            range.setEnd(text, word.index + word[0].length);
            if (range.getClientRects().length > 1) {
              found.push(word[0]);
            }
          }
        }
        return found;
      }),
    );
  return broken;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("a page of a component fails no rule of axe, and its navigation says which page it is", async ({
      page,
    }: Fixtures) => {
      await open(page, docOf(theme, "components/button", scheme));

      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Button",
      );
      await expect(navLink(page, "Button")).toHaveAttribute(
        "aria-current",
        "page",
      );
      await expect(navLink(page, "Switch")).not.toHaveAttribute("aria-current");
      expect(await violationsOf(page)).toStrictEqual([]);
    });

    test("the first page fails no rule of axe, in the theme of its address", async ({
      page,
    }: Fixtures) => {
      await open(
        page,
        scheme === "dark" ? `/${theme}?scheme=dark` : `/${theme}`,
      );

      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        await colorOf(page, "background"),
      );
      expect(await violationsOf(page)).toStrictEqual([]);
    });
  });
}

test.describe("a page of a component", () => {
  test("draws an example live, above the code of its own file", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const example = page.locator("figure").first();

    await expect(
      example.getByRole("button", { name: "Save changes" }),
    ).toBeVisible();
    await expect(example.locator("pre")).toContainText(
      "function ButtonVariants(): ReactNode {",
    );
    await expect(
      example.getByRole("link", { name: "button/variants" }),
    ).toHaveAttribute("href", "/jade/cases/button/variants");
  });

  test("an example is the component itself: it answers a press", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const saving = page.getByRole("button", { name: "Save changes" }).last();

    await saving.click();

    await expect(page.getByRole("button", { name: "Saving…" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  test("shows the props of the component, each with what its doc says", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const row = page.getByRole("row").filter({ hasText: /^variant/u });

    await expect(row).toContainText('"primary" | "secondary"');
    await expect(row).toContainText("What the action is for.");
  });

  test("lists its sections, each a link to a heading of the page", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const sections = page.getByRole("navigation", { name: "On this page" });

    await sections.getByRole("link", { name: "Props" }).click();

    await expect(page).toHaveURL(/#props$/u);
    await expect(
      page.getByRole("heading", { level: 2, name: "Props" }),
    ).toBeInViewport();
  });

  test("links to another page of the docs in the same theme, and to the page before and after", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("violet", "components/button"));
    await page.getByRole("tab", { exact: true, name: "Spec" }).click();

    // The view before is in the page for a moment more, with a link of
    // the same name: the one of the view that shows is meant.
    await expect(
      page
        .getByRole("tabpanel", { exact: true, name: "Spec" })
        .getByRole("link", { exact: true, name: "Props" }),
    ).toHaveAttribute("href", "/violet/docs/architecture#props-or-parts");
    await expect(
      page.getByRole("link", { name: "Next IconButton" }),
    ).toHaveAttribute("href", "/violet/docs/components/icon-button");
  });
});

test.describe("the parts of the site", () => {
  test("a page of a component has the components beside it, and no page of another part", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const parts = page.getByRole("navigation", { exact: true, name: "Site" });

    await expect(navLink(page, "Switch")).toBeVisible();
    await expect(navLink(page, "Every case")).toHaveCount(0);
    await expect(navLink(page, "Introduction")).toHaveCount(0);
    await expect(navLink(page, "Architecture")).toHaveCount(0);
    await expect(
      parts.getByRole("link", { exact: true, name: "Components" }),
    ).toHaveAttribute("aria-current", "true");
    await expect(
      parts.getByRole("link", { exact: true, name: "Docs" }),
    ).not.toHaveAttribute("aria-current");
  });

  test("a page of the docs has the other pages of the docs beside it, and no component, and fails no rule of axe", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "foundations/color"));
    const parts = page.getByRole("navigation", { exact: true, name: "Site" });

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Color");
    await expect(page.getByRole("main")).toContainText("Foundations");
    await expect(navLink(page, "Color")).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(navLink(page, "Introduction")).toBeVisible();
    await expect(navLink(page, "Design principles")).toBeVisible();
    await expect(navLink(page, "Checklist")).toBeVisible();
    await expect(navLink(page, "Architecture")).toHaveCount(0);
    await expect(navLink(page, "Button")).toHaveCount(0);
    await expect(navLink(page, "Every case")).toHaveCount(0);
    await expect(
      parts.getByRole("link", { exact: true, name: "Docs" }),
    ).toHaveAttribute("aria-current", "true");
    expect(await violationsOf(page)).toStrictEqual([]);
  });

  test("a page for who changes the library has its own part beside it, with the page of every case, and the header names that part apart, and it fails no rule of axe", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "architecture"));

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Architecture",
    );
    await expect(page.getByRole("main")).toContainText("Contributing");
    await expect(navLink(page, "Architecture")).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(navLink(page, "Conventions")).toBeVisible();
    await expect(navLink(page, "Every case")).toBeVisible();
    await expect(navLink(page, "Introduction")).toHaveCount(0);
    await expect(navLink(page, "Button")).toHaveCount(0);
    await expect(
      page
        .getByRole("navigation", { exact: true, name: "Site" })
        .getByRole("link"),
    ).toHaveText(["Docs", "Components"]);
    await expect(
      page
        .getByRole("navigation", { exact: true, name: "Project" })
        .getByRole("link", { exact: true, name: "Develop" }),
    ).toHaveAttribute("aria-current", "true");
    expect(await violationsOf(page)).toStrictEqual([]);
  });

  test("the page of every case is in the part for who changes the library", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/cases");

    await expect(navLink(page, "Every case")).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(navLink(page, "Architecture")).toBeVisible();
    await expect(navLink(page, "Button")).toHaveCount(0);
    await expect(navLink(page, "Introduction")).toHaveCount(0);
    await expect(
      page
        .getByRole("navigation", { exact: true, name: "Project" })
        .getByRole("link", { exact: true, name: "Develop" }),
    ).toHaveAttribute("aria-current", "true");
  });

  test("the link of a part leads to its first page, where the navigation is that of the part", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));

    await page
      .getByRole("navigation", { exact: true, name: "Site" })
      .getByRole("link", { exact: true, name: "Docs" })
      .click();

    await expect(page).toHaveURL(/\/jade\/docs\/start\/introduction$/u);
    await expect(navLink(page, "Introduction")).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(navLink(page, "Button")).toHaveCount(0);
  });

  test("the pages before and after end with the part: its last page leads to none after, and its first to none before", async ({
    page,
  }: Fixtures) => {
    const pager = page.getByRole("navigation", {
      name: "The page before, and the page after",
    });

    await open(page, docOf("jade", "releasing"));

    await expect(pager.getByRole("link")).toHaveText(/Previous\s*Development/u);

    await open(page, docOf("jade", "components/button"));

    await expect(pager.getByRole("link")).toHaveText(/Next\s*IconButton/u);
  });

  test("on a phone, where the header names no part, the sheet lists every part @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));

    await page.getByRole("button", { name: "Menu" }).click();
    const sheet = page.getByRole("dialog", { name: "Gốm" });

    await expect(
      sheet.getByRole("link", { exact: true, name: "Introduction" }),
    ).toBeVisible();
    await expect(
      sheet.getByRole("link", { exact: true, name: "Every case" }),
    ).toBeAttached();

    await sheet
      .getByRole("link", { exact: true, name: "Architecture" })
      .click();

    await expect(page).toHaveURL(/\/jade\/docs\/architecture$/u);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});

test.describe("the switches", () => {
  test("of theme goes to the same page in the other theme, whose colors it then has", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const jade = await colorOf(page, "primary");

    await page
      .getByRole("navigation", { name: "Theme" })
      .getByRole("link", { name: "violet" })
      .click();

    await expect(page).toHaveURL(/\/violet\/docs\/components\/button$/u);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "violet");
    await expect
      .poll(async () => {
        const violet = await colorOf(page, "primary");
        return violet;
      })
      .not.toBe(jade);
  });

  test("of scheme puts the page in dark at once, and keeps the choice for the next page", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));

    await expect(page.locator("html")).not.toHaveClass(/dark/u);

    await page.getByRole("button", { name: "Scheme" }).click();
    await page.getByRole("menuitemradio", { name: "Dark" }).click();

    await expect(page.locator("html")).toHaveClass(/dark/u);

    await open(page, docOf("jade", "components/switch"));

    await expect(page.locator("html")).toHaveClass(/dark/u);
  });
});

test.describe("the ground that an example stands on", () => {
  test("changes nothing of how the example lays itself out, on the page of every component", async ({
    page,
  }: Fixtures) => {
    // The page of every component is opened, with each of its examples:
    // Firefox takes most of the time of a test for it on a small machine.
    test.slow();
    await open(page, docOf("jade", "components/button"));
    const addresses = await page
      .getByRole("navigation", { exact: true, name: "Pages" })
      .getByRole("link")
      .evaluateAll((links: readonly Element[]) =>
        links.map((link: Element) => link.getAttribute("href") ?? ""),
      );

    const changed = await readOnEach(
      page,
      addresses,
      async (tab: Page, address: string) => {
        await open(tab, address);
        const found = await tab.evaluate(laidOutByGround, address);
        return found;
      },
    );

    expect(addresses.length).toBeGreaterThan(20);
    expect(changed.flat()).toStrictEqual([]);
  });

  test("leaves a banner as wide as its example makes it, on a phone @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/banner"));
    const example = page
      .locator("figure")
      .filter({ has: page.getByRole("link", { name: "banner/variants" }) })
      .locator("> div:first-child > div");
    const widths = await example.evaluate((node: Element) => [
      node.getBoundingClientRect().width,
      node.firstElementChild?.getBoundingClientRect().width,
    ]);

    // The page is 320 px wide: 16 px at each side, the edge of the
    // example, and 20 px of room in its ground.
    expect(widths).toStrictEqual([246, 246]);
  });
});

test.describe("on a phone", () => {
  test("a page fits 320 px with no horizontal scroll, and the navigation is behind a button, in a sheet that closes on the way to a page @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));

    const widths = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.clientWidth,
    ]);

    expect(widths).toStrictEqual([320, 320]);

    await page.getByRole("button", { name: "Menu" }).click();
    const sheet = page.getByRole("dialog", { name: "Gốm" });
    await sheet.getByRole("link", { exact: true, name: "Switch" }).click();

    await expect(page).toHaveURL(/\/jade\/docs\/components\/switch$/u);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Switch");
  });

  test("a block of code scrolls sideways within itself, and takes the focus so that the keys scroll it, while a short one takes none @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "start/installation"));
    const blocks = page.locator("pre");
    const long = blocks.filter({ hasText: "colorSchemeScript" });
    const short = blocks.filter({ hasText: "pnpm add @lynstack/gom-react" });

    const widths = await long.evaluate((block: Element) => ({
      page: document.documentElement.scrollWidth,
      scrolls: block.scrollWidth > block.clientWidth,
    }));

    expect(widths).toStrictEqual({ page: 320, scrolls: true });
    await expect(long).toHaveAttribute("tabindex", "0");
    await expect(short).not.toHaveAttribute("tabindex");

    // The key is held: WebKit scrolls for as long as it is down, and
    // hardly at all for a key let go at once.
    await long.focus();
    await page.keyboard.down("ArrowRight");

    await expect
      .poll(async () => {
        const left = await long.evaluate((block: Element) => block.scrollLeft);
        return left;
      })
      .toBeGreaterThan(0);

    await page.keyboard.up("ArrowRight");
  });
});

test.describe("under the lead of a component's page", () => {
  test("stands the line that imports it, what it is built on and how it is written, and where its source is read", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/tabs"));
    const article = page.getByRole("article");

    await expect(article.locator("pre").first()).toHaveText(
      'import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";',
    );
    await expect(article.getByRole("definition")).toHaveText([
      "Ark UI",
      "Parts",
    ]);
    await expect(
      article.getByRole("link", { exact: true, name: "Recipe" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/lynstack/gom/blob/main/packages/core/src/tabs/tabs.ts",
    );
  });

  test("a component of the browser's own element, which takes props, says so", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));

    await expect(page.getByRole("article").getByRole("definition")).toHaveText([
      "The browser’s own element",
      "Props",
    ]);
  });
});

test.describe("the two views of a component's page", () => {
  test("show the guide first, and the spec behind its tab, by a press and by the arrows", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/tabs"));
    const guide = page.getByRole("heading", { exact: true, name: "Usage" });
    const spec = page.getByRole("heading", { exact: true, name: "Spec" });

    await expect(guide).toBeVisible();
    await expect(spec).toBeHidden();

    await page.getByRole("tab", { exact: true, name: "Spec" }).click();

    await expect(spec).toBeVisible();
    await expect(guide).toBeHidden();

    await page.keyboard.press("ArrowLeft");

    await expect(
      page.getByRole("tab", { exact: true, name: "Guide" }),
    ).toBeFocused();
    await expect(guide).toBeVisible();
  });

  test("a link to a heading of the view that is hidden shows that view, with the heading under the header", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/tabs"));
    const sections = page.getByRole("navigation", { name: "On this page" });

    await sections.getByRole("link", { exact: true, name: "Spec" }).click();

    const spec = page.getByRole("heading", { exact: true, name: "Spec" });
    await expect(spec).toBeInViewport();
    await expect(
      page.getByRole("tab", { exact: true, name: "Spec" }),
    ).toHaveAttribute("aria-selected", "true");

    await sections
      .getByRole("link", { exact: true, name: "Keyboard interactions" })
      .click();

    await expect(
      page.getByRole("heading", { exact: true, name: "Keyboard interactions" }),
    ).toBeInViewport();
    await expect(spec).toBeHidden();
  });

  test("an address that points at a heading of the spec opens on the spec", async ({
    page,
  }: Fixtures) => {
    await open(page, `${docOf("jade", "components/text-field")}#colors`);

    await expect(
      page.getByRole("heading", { exact: true, name: "Colors" }),
    ).toBeInViewport();
    await expect(
      page.getByRole("heading", { exact: true, name: "Usage" }),
    ).toBeHidden();
  });

  test("the list of sections marks the section, or the part of one, that is read, and none of the view that is hidden", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/tabs"));
    const sections = page.getByRole("navigation", { name: "On this page" });

    await page
      .getByRole("heading", { exact: true, name: "Examples" })
      .scrollIntoViewIfNeeded();
    // By the page itself: WebKit drops a turn of the wheel that comes
    // at once after another scroll.
    await page.evaluate(() => {
      scrollBy(0, 400);
    });

    await expect(sections.locator("[aria-current]")).toHaveText(
      "With icons and a disabled tab",
    );
  });

  test("the spec fails no rule of axe", async ({ page }: Fixtures) => {
    await open(page, docOf("jade", "components/tabs"));
    await page.getByRole("tab", { exact: true, name: "Spec" }).click();
    await expect(
      page.getByRole("heading", { exact: true, name: "Spec" }),
    ).toBeVisible();

    expect(await violationsOf(page)).toStrictEqual([]);
  });
});

test.describe("the keys of a component", () => {
  test("are drawn as the library's Kbd draws one, each one alone", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/tabs"));
    const keys = page
      .getByRole("row")
      .filter({ hasText: "Moves to the first tab" })
      .locator("kbd");

    await expect(keys).toHaveText(["Home", "End"]);

    const written = await lookOf(keys.first());
    await open(page, docOf("jade", "components/kbd"));

    expect(await lookOf(page.locator("p > kbd[class]").first())).toStrictEqual(
      written,
    );
  });
});

test.describe("the rules of a component", () => {
  test("stand side by side: what to do and what not to, each drawn live over a sentence that starts with which it is", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const rules = page.locator("figure[data-kind]");

    await expect(rules.locator("strong")).toHaveText(["Do", "Don't"]);
    await expect(
      rules.nth(0).getByRole("button", { name: "Cancel" }),
    ).toBeVisible();
    await expect(
      rules.nth(1).getByRole("button", { name: "Export" }),
    ).toBeVisible();
    await expect(rules.nth(0).locator("strong")).toHaveCSS(
      "color",
      await colorOf(page, "success-foreground"),
    );
    await expect(rules.nth(1).locator("figcaption")).toHaveCSS(
      "border-top-color",
      await colorOf(page, "destructive"),
    );
  });

  test("start their sentences level, though one example is taller than the other", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/text-field"));

    const places = await page
      .locator("figure[data-kind]")
      .evaluateAll((cards: readonly Element[]) =>
        cards.map((card: Element) => [
          card.getBoundingClientRect().top,
          card.firstElementChild?.getBoundingClientRect().height,
          card.lastElementChild?.getBoundingClientRect().top,
        ]),
      );
    const [first = [], second = []] = places;

    expect(second[0]).toBe(first[0]);
    expect(second[2]).toBe(first[2]);
    expect(second[1]).toBe(first[1]);
  });

  test("of a component that floats draw it standing still, so that the rule is seen without a press", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/dialog"));
    const rules = page.locator("figure[data-kind]");

    await expect(rules.nth(0).getByText("Delete forever")).toBeVisible();
    await expect(rules.nth(1).getByText("OK", { exact: true })).toBeVisible();
    await expect(rules.locator("[inert]")).toHaveCount(2);
  });

  test("stand one over the other on a phone @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/tabs"));

    const places = await page
      .locator("figure[data-kind]")
      .evaluateAll((cards: readonly Element[]) =>
        cards.map((card: Element) => card.getBoundingClientRect().left),
      );

    expect(places[1]).toBe(places[0]);
  });
});

test.describe("the components in the navigation", () => {
  test("stand under the heading of what each is for, and the pages before and after follow that order", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/toolbar"));
    const groups = page
      .getByRole("navigation", { exact: true, name: "Pages" })
      .locator("> ul > li");

    await expect(groups.locator("> p")).toHaveText([
      "Overview",
      "Actions",
      "Forms",
      "Feedback",
      "Overlays",
      "Data display",
      "Navigation",
    ]);
    await expect(groups.first().getByRole("link")).toHaveText([
      "All components",
    ]);
    await expect(groups.nth(1).getByRole("link")).toHaveText([
      "Button",
      "IconButton",
      "SplitButton",
      "ToggleButton",
      "Toolbar",
    ]);
    await expect(groups.last().getByRole("link")).toHaveText([
      "Pagination",
      "Tabs",
    ]);
    // The last of one group leads to the first of the next.
    await expect(
      page
        .getByRole("navigation", {
          name: "The page before, and the page after",
        })
        .getByRole("link"),
    ).toHaveText([/Previous\s*ToggleButton/u, /Next\s*\S+/u]);
    await expect(page.getByRole("main")).toContainText("Actions");
  });
});

test.describe("the heading of a page", () => {
  test("is the one heading of the page that a screen reader meets, on the first page, on the page of every case and on every page of the docs", async ({
    page,
  }: Fixtures) => {
    // Every page of the site is opened, each in a tab: Firefox takes
    // most of the time of a test for it, and more on a busy machine.
    test.slow();
    const addresses = [
      "/",
      "/jade",
      "/jade/cases",
      ...(await docAddresses(page)),
    ];

    const counted = await readOnEach(
      page,
      addresses,
      async (tab: Page, address: string) => {
        await tab.goto(address);
        // What stands still on a page is read by no screen reader.
        const headings = await tab.locator("h1:not([inert] *)").count();
        return headings === 1 ? [] : [`${address}: ${headings}`];
      },
    );

    expect(addresses.length).toBeGreaterThan(30);
    expect(counted.flat()).toStrictEqual([]);
  });

  test("a component that draws a page is shown standing still: its own heading is not read, and nothing in it takes the focus", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/status-screen"));
    const still = page.locator("[data-still='status-screen/failed']").first();

    await expect(still).toHaveAttribute("inert");
    await expect(still.getByText("Couldn't load this note")).toBeVisible();
    await expect(page.locator("h1:not([inert] *)")).toHaveText("StatusScreen");

    const taken = await still
      .getByText("Try again", { exact: true })
      .evaluate((button: Element) => {
        if (button instanceof HTMLElement) {
          button.focus();
        }
        return document.activeElement === button;
      });

    expect(taken).toBe(false);
    await expect(
      page.getByRole("link", { name: "status-screen/failed" }),
    ).toHaveAttribute("href", "/jade/cases/status-screen/failed");
  });

  test("of the cases of a component is the component's name, as its page writes it", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/cases");

    await expect(
      page.getByRole("heading", { exact: true, level: 2, name: "IconButton" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: /icon-button/iu }),
    ).toHaveCount(0);
  });
});

test.describe("the list of a page's sections", () => {
  test("names the parts of each section under it, set in, each a link to its heading", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const sections = page.getByRole("navigation", { name: "On this page" });
    const part = sections.getByRole("link", { exact: true, name: "Sizes" });

    const set = await Promise.all(
      [sections.getByRole("link", { exact: true, name: "Examples" }), part].map(
        async (link: Readonly<ReturnType<Page["getByRole"]>>) => {
          const left = await link.evaluate(
            (node: Element) => getComputedStyle(node).paddingInlineStart,
          );
          return left;
        },
      ),
    );

    expect(set).toStrictEqual(["16px", "28px"]);

    await part.click();

    await expect(page).toHaveURL(/#sizes$/u);
    await expect(
      page.getByRole("heading", { exact: true, level: 3, name: "Sizes" }),
    ).toBeInViewport();
  });

  test("stands above the page, behind a press, where the screen has no room beside it", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 800, width: 1024 });
    await open(page, docOf("jade", "components/button"));
    const sections = page.getByRole("navigation", { name: "On this page" });

    await expect(sections).toHaveCount(0);

    await page.locator("summary").filter({ hasText: "On this page" }).click();
    await sections.getByRole("link", { exact: true, name: "Props" }).click();

    await expect(page).toHaveURL(/#props$/u);
    await expect(
      page.getByRole("heading", { level: 2, name: "Props" }),
    ).toBeInViewport();
  });
});

test.describe("a table of a page", () => {
  test("of three columns or more keeps a width its words are read at, and scrolls within itself by the keys on a phone, so that no page of the docs scrolls sideways @coarse", async ({
    page,
  }: Fixtures) => {
    // Every page of the docs is opened: WebKit takes most of the time of
    // a test for it on a small machine.
    test.slow();
    await open(page, docOf("jade", "components/button"));
    const holder = page
      .locator("div")
      .filter({ has: page.locator("> table") })
      .filter({ hasText: "What the action is for." });

    const widths = await holder.evaluate((node: Element) => [
      node.clientWidth,
      node.scrollWidth,
      document.documentElement.scrollWidth,
    ]);

    // As wide as its words ask, and never under the width that three
    // columns are read at.
    expect(widths[0]).toBe(288);
    expect(widths[1]).toBeGreaterThanOrEqual(544);
    expect(widths[2]).toBe(320);
    await expect(holder).toHaveAttribute("tabindex", "0");

    const addresses = await docAddresses(page);
    const wide = await readOnEach(
      page,
      addresses,
      async (tab: Page, address: string) => {
        await tab.goto(address);
        const width = await tab.evaluate(
          () => document.documentElement.scrollWidth,
        );
        return width === 320 ? [] : [`${address}: ${width}`];
      },
    );

    expect(addresses.length).toBeGreaterThan(30);
    expect(wide.flat()).toStrictEqual([]);
  });

  for (const slug of ["components/segmented-control", "guides/styling"]) {
    test(`never breaks a word of its first column in two, nor what a prop is when left out, on ${slug}`, async ({
      page,
    }: Fixtures) => {
      await open(page, docOf("jade", slug));

      expect(await brokenWords(page)).toStrictEqual([]);
    });
  }

  test("breaks no such word on a phone either, where it scrolls within itself @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/segmented-control"));

    expect(await brokenWords(page)).toStrictEqual([]);
  });

  test("of two columns is as wide as the page, and takes no focus", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/tabs"));
    const holder = page
      .locator("div")
      .filter({ has: page.locator("> table") })
      .filter({ hasText: "Moves to the first tab" });

    await expect(holder).not.toHaveAttribute("tabindex");
  });
});
