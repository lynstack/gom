/**
 * How the site looks, behind one button of its header: the panel, the
 * theme, which is an address of its own, and the color scheme.
 */
import type { Locator, Page, Response } from "@playwright/test";
import { changeScheme, changeTheme, openAppearance } from "./appearance.ts";
import { colorOf, open, test } from "./site.ts";
import { docOf, violationsWithin } from "./pages.ts";
import { expect } from "@playwright/test";
import { pressTab } from "./engines.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The color that `element` is filled with. */
async function backgroundOf(element: Readonly<Locator>): Promise<string> {
  const color = await element.evaluate(
    (found: Element) => getComputedStyle(found).backgroundColor,
  );
  return color;
}

/** Whether the document says that the machine is Apple's, whose key for a shortcut is Command. */
async function markOfApple(page: Page): Promise<boolean> {
  const marked = await page
    .locator("html")
    .evaluate((root: Element) => root.matches("[data-apple]"));
  return marked;
}

test.describe("the panel", () => {
  test("stays open from one theme to the next, with the focus on the theme that holds, and gives it back to its button", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const button = page.getByRole("button", { name: /^Appearance/u });
    await button.focus();
    await page.keyboard.press("Enter");
    const themes = page
      .getByRole("dialog", { name: "Appearance" })
      .getByRole("navigation", { name: "Theme" });

    await expect(themes.getByRole("link", { name: "Jade" })).toBeFocused();
    await expect(themes.getByRole("link", { name: "Jade" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await pressTab(page);
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/violet\/docs\/components\/button$/u);
    await expect(themes.getByRole("link", { name: "Violet" })).toBeFocused();
    await expect(themes.locator("[aria-current]")).toHaveText(/Violet$/u);

    await page.keyboard.press("Escape");

    await expect(themes).toHaveCount(0);
    await expect(button).toBeFocused();
    await expect(button).toHaveAccessibleName("Appearance: Violet");
  });

  test("shows each theme in its own main color, in the scheme of the page", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button", "dark"));
    const appearance = await openAppearance(page);
    const shown = await backgroundOf(
      appearance.getByRole("link", { name: "Violet" }).locator(".bg-primary"),
    );

    await open(page, docOf("violet", "components/button", "dark"));

    expect(shown).toBe(
      await backgroundOf(page.locator("main .bg-primary").first()),
    );
  });

  for (const scheme of ["light", "dark"] as const) {
    test(`keeps the rules of axe, in ${scheme}`, async ({ page }: Fixtures) => {
      await open(page, docOf("jade", "components/button", scheme));
      await openAppearance(page);

      expect(await violationsWithin(page, "[role=dialog]")).toStrictEqual([]);
    });
  }

  test("is the same on a phone, where it fits the screen and a finger changes the theme @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const appearance = await openAppearance(page);
    const violet = appearance.getByRole("link", { name: "Violet" });

    await expect(appearance).toBeInViewport({ ratio: 1 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
    const box = await violet.boundingBox();
    expect(Math.min(box?.width ?? 0, box?.height ?? 0)).toBeGreaterThanOrEqual(
      44,
    );

    await violet.click();

    await expect(page).toHaveURL(/\/violet\/docs\/components\/button$/u);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "violet");
  });
});

test.describe("the theme", () => {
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

    await changeTheme(page, "Violet");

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
      .getByRole("dialog", { name: "Appearance" })
      .getByRole("link", { name: "Violet" });
    await openAppearance(page);

    await expect(violet).toHaveAttribute(
      "href",
      "/violet/docs/components/tabs#keyboard-interactions",
    );

    await page
      .getByRole("navigation", { name: "On this page" })
      .getByRole("link", { exact: true, name: "Colors" })
      .click();
    await openAppearance(page);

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

  test("leads to the same page in the other theme, whose colors it then has", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const jade = await colorOf(page, "primary");

    await changeTheme(page, "Violet");

    await expect(page).toHaveURL(/\/violet\/docs\/components\/button$/u);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "violet");
    await expect
      .poll(async () => {
        const violet = await colorOf(page, "primary");
        return violet;
      })
      .not.toBe(jade);
  });
});

test.describe("the scheme", () => {
  for (const chosen of ["System", "Dark"] as const) {
    test(`stays dark when the theme changes, with ${chosen} chosen on a dark system, and the search keeps the key of the machine`, async ({
      page,
    }: Fixtures) => {
      await page.emulateMedia({ colorScheme: "dark" });
      await open(page, docOf("jade", "components/button"));
      await changeScheme(page, chosen);
      const key = await markOfApple(page);

      await changeTheme(page, "Violet");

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

    const appearance = await openAppearance(page);

    await expect(
      appearance.getByRole("radio", { name: "System" }),
    ).toBeChecked();

    await appearance.getByText("Light", { exact: true }).click();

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

    await changeScheme(page, "Light");

    await expect(page.locator("html")).not.toHaveClass(/dark/u);

    const appearance = await openAppearance(page);

    await expect(
      appearance.getByRole("radio", { name: "Light" }),
    ).toBeChecked();
  });

  test("puts the page in dark at once, and keeps the choice for the next page", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));

    await expect(page.locator("html")).not.toHaveClass(/dark/u);

    await changeScheme(page, "Dark");

    await expect(page.locator("html")).toHaveClass(/dark/u);

    await open(page, docOf("jade", "components/switch"));

    await expect(page.locator("html")).toHaveClass(/dark/u);
  });
});
