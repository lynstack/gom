/**
 * The contract of SearchField, on the cases the site draws: what a
 * person and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { PAGES, addressOf, colorOf, open, overflowOf, test } from "./site.ts";
import { TYPEFACE, forceColors, pressTab } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The search field named `name`. */
function searchOf(page: Page, name: string): Locator {
  return page.getByRole("searchbox", { exact: true, name });
}

/** Where the parts of the field around `input` stand, in px from its edges. */
async function placesOf(
  input: Readonly<Locator>,
): Promise<Readonly<Record<string, number>>> {
  const places = await input.evaluate((node: Element) => {
    const box = node.getBoundingClientRect();
    const icon = node.parentElement
      ?.querySelector("[data-part='icon']")
      ?.getBoundingClientRect();
    return {
      icon: icon?.width ?? 0,
      iconFromStart: (icon?.left ?? 0) - box.left,
      iconFromTop: (icon?.top ?? 0) - box.top,
      iconToBottom: box.bottom - (icon?.bottom ?? 0),
      text: Number(getComputedStyle(node).paddingLeft.replace("px", "")),
    };
  });
  return places;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("it is a fill in muted with no edge, its icon and its placeholder in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "search-field/sizes"));
      const input = searchOf(page, "Tìm đơn");
      const quiet = await colorOf(page, "muted-foreground");

      await expect(input).toHaveCSS(
        "background-color",
        await colorOf(page, "muted"),
      );
      await expect(input).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
      await expect(input.locator("xpath=../*[@data-part='icon']")).toHaveCSS(
        "color",
        quiet,
      );
      expect(
        await input.evaluate(
          (node: Element) => getComputedStyle(node, "::placeholder").color,
        ),
      ).toBe(quiet);
    });

    test("focused by Tab it has a ring of 2 px on its edge", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "search-field/filled"));
      const input = searchOf(page, "Tìm khách");

      await pressTab(page);

      await expect(input).toBeFocused();
      await expect(input).toHaveCSS("outline-style", "solid");
      await expect(input).toHaveCSS("outline-width", "2px");
      await expect(input).toHaveCSS("outline-offset", "-1px");
      await expect(input).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
    });
  });
}

test.describe("its size", () => {
  for (const [name, tall, corner] of [
    ["Tìm khách", 36, "10px"],
    ["Tìm đơn", 40, "12px"],
  ] as const) {
    test(`${name} is ${String(tall)} px tall with a corner of ${corner}, its icon 16 px at its middle, and 8 px before its text`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "search-field/sizes"));
      const input = searchOf(page, name);

      await expect(input).toHaveCSS("height", `${String(tall)}px`);
      await expect(input).toHaveCSS("border-top-left-radius", corner);
      await expect(input).toHaveCSS("font-size", "14px");
      await expect(input).toHaveCSS("font-family", TYPEFACE);
      expect(await placesOf(input)).toStrictEqual({
        icon: 16,
        iconFromStart: 12,
        iconFromTop: (tall - 16) / 2,
        iconToBottom: (tall - 16) / 2,
        text: 36,
      });
    });

    test(`${name} is 44 px tall on a coarse pointer, with text of 16 px @coarse`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "search-field/sizes"));
      const input = searchOf(page, name);

      await expect(input).toHaveCSS("height", "44px");
      await expect(input).toHaveCSS("font-size", "16px");
    });
  }

  test("in a toolbar it is as tall as the controls beside it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "search-field/in-a-toolbar"));

    await expect(searchOf(page, "Search orders")).toHaveCSS("height", "36px");
    await expect(page.locator("main [data-part='list']")).toHaveCSS(
      "height",
      "36px",
    );
    await expect(page.getByRole("button", { name: "Export" })).toHaveCSS(
      "height",
      "36px",
    );
  });
});

test.describe("typing", () => {
  test("a click on its icon puts the focus in it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "search-field/sizes"));
    const input = searchOf(page, "Tìm đơn");

    const box = await input.boundingBox();
    await page.mouse.click((box?.x ?? 0) + 20, (box?.y ?? 0) + 20);

    await expect(input).toBeFocused();
  });

  test("the list under it is filtered by each key", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "search-field/filters-a-list"));
    await expect(page.getByRole("listitem")).toHaveCount(5);

    await searchOf(page, "Search voices").pressSequentially("tâ");

    await expect(page.getByRole("listitem")).toHaveText(["Tâm"]);
  });

  test("a search on a server shows a spinner until its answer comes, and the last results until then", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "search-field/from-a-server"));
    const input = searchOf(page, "Search books");

    await input.pressSequentially("em");

    await expect(page.locator("[data-part='spinner']")).toBeVisible();
    await expect(page.getByRole("listitem")).toHaveCount(5);
    await expect(input).toBeFocused();

    await expect(page.getByRole("listitem")).toHaveText(["Emma"]);
    await expect(page.locator("[data-part='spinner']")).toHaveCount(0);
  });
});

test("disabled, it is dimmed to half and takes no focus", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "search-field/disabled"));
  const input = searchOf(page, "Tìm khách");

  await expect(input).toBeDisabled();
  await expect(input.locator("xpath=..")).toHaveCSS("opacity", "0.5");
});

test("forced colors draws its edge", async ({ page }: Fixtures) => {
  await forceColors(page);
  await open(page, addressOf("jade", "light", "search-field/filled"));
  const input = searchOf(page, "Tìm khách");

  await expect(input).toHaveCSS("border-top-width", "1px");
  await expect(input).not.toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
});

for (const name of ["busy-long", "stacked-accents", "in-a-toolbar"] as const) {
  test(`${name}: nothing is wider than a screen of 320 px`, async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 640, width: 320 });
    await open(page, addressOf("jade", "light", `search-field/${name}`));

    expect(await overflowOf(page.locator("html"))).toBeLessThanOrEqual(0);
  });
}
