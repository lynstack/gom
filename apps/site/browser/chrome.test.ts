/**
 * What stands around every page of the site: the header and the foot,
 * the page of an address that leads nowhere, the switches of theme and
 * scheme, and what a page says of itself to a search engine.
 */
import type { Page, Response } from "@playwright/test";
import { docOf, foundIn } from "./pages.ts";
import { open, test, violationsOf } from "./site.ts";
import { expect } from "@playwright/test";
import { pressTab } from "./engines.ts";
import { readFileSync } from "node:fs";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The version of the library, as the package of the components names it. */
function libraryVersion(): string {
  const manifest: unknown = JSON.parse(
    readFileSync(
      new URL("../../../packages/react/package.json", import.meta.url),
      "utf8",
    ),
  );
  return typeof manifest === "object" &&
    manifest !== null &&
    "version" in manifest
    ? String(manifest.version)
    : "";
}

/** What the page says of itself in its head under `name`, a `<meta>` by its name or its property. */
async function saidAs(page: Page, name: string): Promise<string | null> {
  const said = await page
    .locator(`meta[name="${name}"], meta[property="${name}"]`)
    .getAttribute("content");
  return said;
}

/** Whether the document says that the machine is Apple's, whose key for a shortcut is Command. */
async function markOfApple(page: Page): Promise<boolean> {
  const marked = await page
    .locator("html")
    .evaluate((root: Element) => root.matches("[data-apple]"));
  return marked;
}

test.describe("the header", () => {
  test("starts with a link past it, which is in sight only with the focus, and gives the content the focus", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const skip = page.getByRole("link", { name: "Skip to the content" });

    await expect(skip).not.toBeInViewport();

    await pressTab(page);

    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();

    await page.keyboard.press("Enter");

    await expect(page.locator("#content")).toBeFocused();
    await expect(page.locator("#content").getByRole("main")).toBeVisible();
  });

  test("says which version of the library the site draws, and leads to its package and to the repository", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const project = page.getByRole("navigation", {
      exact: true,
      name: "Project",
    });
    const version = libraryVersion();

    expect(version).toMatch(/^\d+\.\d+\.\d+/u);
    await expect(
      project.getByRole("link", { exact: true, name: `v${version} on npm` }),
    ).toHaveAttribute(
      "href",
      "https://www.npmjs.com/package/@lynstack/gom-react",
    );
    await expect(
      project.getByRole("link", { exact: true, name: "GitHub" }),
    ).toHaveAttribute("href", "https://github.com/lynstack/gom");
  });

  test("on a phone, where it has no room for the project, the sheet leads there @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");

    await expect(
      page.getByRole("navigation", { exact: true, name: "Project" }),
    ).toBeHidden();

    await page.getByRole("button", { name: "Menu" }).click();
    const sheet = page.getByRole("dialog", { name: "Gốm" });

    await expect(
      sheet.getByRole("link", { exact: true, name: "GitHub" }),
    ).toHaveAttribute("href", "https://github.com/lynstack/gom");
    await expect(sheet.locator("nav > ul > li > p")).toHaveText([
      "Docs",
      "Components",
      "Develop",
      "Project",
    ]);
  });

  test("on a phone, where it has no room for the themes, the sheet changes the theme, and no page is wider than the screen @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const themes = page.getByRole("navigation", { name: "Theme" });

    await expect(themes).toBeHidden();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);

    await page.getByRole("button", { name: "Menu" }).click();
    await themes.getByRole("link", { name: "violet" }).click();

    await expect(page).toHaveURL(/\/violet\/docs\/components\/button$/u);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "violet");
  });
});

test.describe("the foot", () => {
  test("leads to the pages for who changes the library, to the project, and to the list that a coding agent reads", async ({
    page,
  }: Fixtures) => {
    await open(page, "/violet");
    const foot = page.getByRole("navigation", { exact: true, name: "Foot" });

    await expect(
      foot.getByRole("link", { exact: true, name: "Architecture" }),
    ).toHaveAttribute("href", "/violet/docs/architecture");
    await expect(
      foot.getByRole("link", { exact: true, name: "Every case" }),
    ).toHaveAttribute("href", "/violet/cases");
    await expect(
      foot.getByRole("link", { exact: true, name: "npm" }),
    ).toHaveAttribute(
      "href",
      "https://www.npmjs.com/package/@lynstack/gom-react",
    );
    await expect(
      foot.getByRole("link", { exact: true, name: "llms.txt" }),
    ).toHaveAttribute("href", "/llms.txt");
    await expect(page.getByRole("contentinfo")).toContainText(
      `v${libraryVersion()} · MIT licensed`,
    );
  });
});

test.describe("an address that leads nowhere", () => {
  // The browser logs that the server answered 404.
  test.use({ expected: ["status of 404"] });

  for (const address of [
    "/jade/docs/components/nothing",
    "/jade/cases/button/nothing",
    "/jade/cases/x/y",
    "/violet/nothing",
    "/nothing",
    "/docs/nothing.md",
  ]) {
    test(`${address} is answered 404, with the page that says so`, async ({
      page,
    }: Fixtures) => {
      const answer = await page.goto(address);

      expect(answer?.status()).toBe(404);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Page not found",
      );
    });
  }

  test("has a page in the site's own look, under its header, with the ways back, and it fails no rule of axe", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/docs/components/nothing");

    await expect(page).toHaveTitle("Page not found · Gốm");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "teal");
    await expect(
      page.getByRole("link", { name: "Go to the first page" }),
    ).toHaveAttribute("href", "/teal");
    await expect(
      page.getByRole("button", { exact: true, name: "Search" }),
    ).toBeVisible();
    // There is no page to show in another theme.
    await expect(page.getByRole("navigation", { name: "Theme" })).toHaveCount(
      0,
    );
    expect(await saidAs(page, "robots")).toBe("noindex");
    expect(await violationsOf(page)).toStrictEqual([]);

    await page.getByRole("link", { name: "Browse the components" }).click();

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "All components",
    );
  });

  test("has a page that fits a phone @coarse", async ({ page }: Fixtures) => {
    await open(page, "/jade/nothing?scheme=dark");

    const widths = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.clientWidth,
    ]);

    expect(widths).toStrictEqual([320, 320]);
    await expect(page.locator("html")).toHaveClass(/dark/u);
    expect(await violationsOf(page)).toStrictEqual([]);
  });
});

test.describe("the address with no theme", () => {
  test("is the first page itself, in the first theme, and no way on to another address", async ({
    page,
  }: Fixtures) => {
    const answer = await page.goto("/");

    expect(answer?.status()).toBe(200);
    expect(answer?.request().redirectedFrom()).toBeNull();
    await expect(page).toHaveURL(/\/$/u);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "teal");
    await expect(page.locator("h1").first()).toHaveText(
      "Shaped once, used everywhere.",
    );
    expect(await violationsOf(page)).toStrictEqual([]);

    await page
      .getByRole("navigation", { name: "Theme" })
      .getByRole("link", { name: "violet" })
      .click();

    await expect(page).toHaveURL(/\/violet$/u);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "violet");
  });
});

test.describe("the switch of theme", () => {
  test("leads to the first page of a theme at its own address, which the server answers with no way on to another", async ({
    page,
  }: Fixtures) => {
    const sentOn: string[] = [];
    page.on("response", (answer: Readonly<Response>) => {
      if (answer.status() >= 300 && answer.status() < 400) {
        sentOn.push(new URL(answer.url()).pathname);
      }
    });
    await open(page, "/jade");

    await page
      .getByRole("navigation", { name: "Theme" })
      .getByRole("link", { name: "violet" })
      .click();

    await expect(page).toHaveURL(/\/violet$/u);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "violet");
    expect(sentOn).toStrictEqual([]);
  });

  test("keeps the heading that the address points at", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      `${docOf("jade", "components/tabs")}#keyboard-interactions`,
    );
    const violet = page
      .getByRole("navigation", { name: "Theme" })
      .getByRole("link", { name: "violet" });

    await expect(violet).toHaveAttribute(
      "href",
      "/violet/docs/components/tabs#keyboard-interactions",
    );

    await page
      .getByRole("navigation", { name: "On this page" })
      .getByRole("link", { exact: true, name: "Colors" })
      .click();

    await expect(violet).toHaveAttribute(
      "href",
      "/violet/docs/components/tabs#colors",
    );

    await violet.click();

    await expect(page).toHaveURL(/\/violet\/docs\/components\/tabs#colors$/u);
    await expect(
      page.getByRole("heading", { exact: true, name: "Colors" }),
    ).toBeInViewport();
  });
});

test.describe("the scheme", () => {
  for (const chosen of ["System", "Dark"] as const) {
    test(`stays dark when the theme changes, with ${chosen} chosen on a dark system, and the search keeps the key of the machine`, async ({
      page,
    }: Fixtures) => {
      await page.emulateMedia({ colorScheme: "dark" });
      await open(page, docOf("jade", "components/button"));
      await page.getByRole("button", { name: "Scheme" }).click();
      await page.getByRole("menuitemradio", { name: chosen }).click();
      const key = await markOfApple(page);

      await page
        .getByRole("navigation", { name: "Theme" })
        .getByRole("link", { name: "violet" })
        .click();

      await expect(page.locator("html")).toHaveAttribute(
        "data-theme",
        "violet",
      );
      await expect(page.locator("html")).toHaveClass(/dark/u);
      expect(await markOfApple(page)).toBe(key);
    });
  }

  test("follows the system while the page is open, until a person chooses one", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ colorScheme: "light" });
    await open(page, docOf("jade", "components/button"));

    await expect(page.locator("html")).not.toHaveClass(/dark/u);

    await page.emulateMedia({ colorScheme: "dark" });

    await expect(page.locator("html")).toHaveClass(/dark/u);

    await page.getByRole("button", { name: "Scheme" }).click();

    await expect(
      page.getByRole("menuitemradio", { name: "System" }),
    ).toHaveAttribute("aria-checked", "true");

    await page.getByRole("menuitemradio", { name: "Light" }).click();

    await expect(page.locator("html")).not.toHaveClass(/dark/u);

    await page.emulateMedia({ colorScheme: "light" });
    await page.emulateMedia({ colorScheme: "dark" });

    await expect(page.locator("html")).not.toHaveClass(/dark/u);
  });

  test("is still set, and still chosen, in a browser that keeps nothing for the site", async ({
    page,
  }: Fixtures) => {
    await page.addInitScript(() => {
      Object.defineProperty(globalThis, "localStorage", {
        get(): never {
          throw new DOMException("The site may keep nothing.", "SecurityError");
        },
      });
    });
    await page.emulateMedia({ colorScheme: "dark" });
    await open(page, docOf("jade", "components/button"));

    await expect(page.locator("html")).toHaveClass(/dark/u);

    await page.getByRole("button", { name: "Scheme" }).click();
    await page.getByRole("menuitemradio", { name: "Light" }).click();

    await expect(page.locator("html")).not.toHaveClass(/dark/u);

    await page.getByRole("button", { name: "Scheme" }).click();

    await expect(
      page.getByRole("menuitemradio", { name: "Light" }),
    ).toHaveAttribute("aria-checked", "true");
  });
});

test.describe("what a page says of itself", () => {
  test("is what it says first, in plain words, with the one address a search engine lists it at, in the first theme, and the card of a shared link", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("violet", "components/sheet"));

    await expect(page).toHaveTitle("Sheet · Gốm");
    expect(await saidAs(page, "description")).toBe(
      "A sheet is a Dialog that comes up from the bottom edge of the viewport, as wide as the viewport: the modal a phone shows in place of a centered window, within reach of a thumb. The user can drag it down to close it. It is also known as a bottom sheet or a drawer.",
    );
    await expect(page.locator("link[rel='canonical']")).toHaveAttribute(
      "href",
      "https://lynstack.github.io/gom/teal/docs/components/sheet",
    );
    expect(await saidAs(page, "og:title")).toBe("Sheet · Gốm");
    expect(await saidAs(page, "og:url")).toBe(
      "https://lynstack.github.io/gom/teal/docs/components/sheet",
    );
    expect(await saidAs(page, "og:image")).toBe(
      "https://lynstack.github.io/gom/og.png",
    );
    expect(await saidAs(page, "twitter:card")).toBe("summary_large_image");
    await expect(page.locator("link[rel='apple-touch-icon']")).toHaveAttribute(
      "href",
      "/apple-touch-icon.png",
    );
    await expect(page.locator("link[rel='icon']")).toHaveAttribute(
      "href",
      "/icon.svg",
    );
  });

  test("its document asks at once for the files of the typeface that the first view is drawn in, and for no other", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "start/introduction"));

    const asked = await page
      .locator("link[rel='preload'][as='font']")
      .evaluateAll((links: readonly Element[]) =>
        links.map((link: Element) => {
          const file = link.getAttribute("href")?.split("/").at(-1) ?? "";
          return `${file.split(".")[0] ?? ""} ${link.getAttribute("type") ?? ""}`;
        }),
      );
    const drawn = await page.evaluate(() => {
      const weights: string[] = [];
      for (const face of document.fonts) {
        if (face.status === "loaded") {
          weights.push(face.weight);
        }
      }
      return weights;
    });

    expect(asked).toStrictEqual([
      "be-vietnam-pro-latin-400-normal font/woff2",
      "be-vietnam-pro-latin-500-normal font/woff2",
      "be-vietnam-pro-latin-600-normal font/woff2",
    ]);
    // Each weight that was asked for is one that the page draws with.
    expect(drawn).toStrictEqual(expect.arrayContaining(["400", "500", "600"]));
  });

  test("the first page is listed at the address with no theme, in whichever theme it is read", async ({
    page,
  }: Fixtures) => {
    await open(page, "/violet");

    await expect(page.locator("link[rel='canonical']")).toHaveAttribute(
      "href",
      "https://lynstack.github.io/gom/",
    );
    expect(await saidAs(page, "description")).toContain("Tokens, themes");
  });

  test("names no search engine that the build was given no code of", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");

    await expect(
      page.locator(
        "meta:is([name='google-site-verification'], [name='msvalidate.01'], [name='yandex-verification'])",
      ),
    ).toHaveCount(0);
  });

  test("the pictures of the card and of the icon are drawn, each at its size", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");

    const sizes = await page.evaluate(async () => {
      const read = await Promise.all(
        ["/og.png", "/apple-touch-icon.png"].map(async (address: string) => {
          const answer = await fetch(address);
          const picture = await createImageBitmap(await answer.blob());
          return [
            answer.headers.get("content-type"),
            picture.width,
            picture.height,
          ];
        }),
      );
      return read;
    });

    expect(sizes).toStrictEqual([
      ["image/png", 1200, 630],
      ["image/png", 180, 180],
    ]);
  });

  test("the page of a case alone is listed by no search engine, and the list of the pages leaves it out, with every page of another theme", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/cases/button/primary");

    expect(await saidAs(page, "robots")).toBe("noindex, nofollow");

    const answer = await page.request.get("/sitemap.xml");
    const listed = foundIn(await answer.text(), "<loc>(?<found>[^<]+)</loc>");

    expect(listed).toContain("https://lynstack.github.io/gom/");
    expect(listed).toContain(
      "https://lynstack.github.io/gom/teal/docs/components/button",
    );
    expect(listed).toContain("https://lynstack.github.io/gom/teal/cases");
    expect(
      listed.filter((address: string) =>
        /\/jade|\/violet|\/cases\/.|^(?!https:\/\/lynstack\.github\.io\/gom\/)/u.test(
          address,
        ),
      ),
    ).toStrictEqual([]);

    const robots = await page.request.get("/robots.txt");

    expect(await robots.text()).toContain(
      "Sitemap: https://lynstack.github.io/gom/sitemap.xml",
    );
  });
});
