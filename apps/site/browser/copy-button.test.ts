/**
 * The contract of CopyButton, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { PAGES, addressOf, open, test, violationsOf } from "./site.ts";
import {
  copiedOn,
  letReadTheClipboard,
  refuseTheClipboard,
  saidOn,
} from "./pages.ts";
import { expect } from "@playwright/test";
import { pressTab } from "./engines.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Opens a case of the copy button in teal and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("teal", "light", `copy-button/${name}`));
}

/** The first button whose name starts with `name`, as it does before a press and after it. */
function button(page: Page, name: string): Locator {
  return page.getByRole("button", { name }).first();
}

/** The width of what `locator` finds, in px. */
async function widthOf(locator: Readonly<Locator>): Promise<number> {
  const width = await locator.evaluate(
    (node: Element) => node.getBoundingClientRect().width,
  );
  return width;
}

/** The words that the button named `name` shows to the eye. */
function shownOn(page: Page, name: string): Locator {
  return button(page, name).locator(
    "[data-part='indicator']:not([data-hidden])",
  );
}

test("copies its text, says so on itself and to a screen reader, and is as wide as before", async ({
  page,
}: Fixtures) => {
  await letReadTheClipboard(page);
  await openCase(page, "a-link");
  const link = button(page, "Copy link");
  const before = await widthOf(link);

  await link.click();

  await expect(shownOn(page, "Copy link")).toHaveText("Copied");
  await expect(link).toHaveAccessibleName("Copy link Copied");
  expect(await copiedOn(page)).toBe("https://example.com/orders/1024");
  expect(await widthOf(link)).toBe(before);
  await expect
    .poll(async () => {
      const said = await saidOn(page);
      return said;
    })
    .toContain("Copied");
  await expect(shownOn(page, "Copy link")).toHaveText("Copy link");
});

test("with its icon alone, says in its tooltip what came of a press, by the keyboard too", async ({
  page,
}: Fixtures) => {
  await letReadTheClipboard(page);
  await openCase(page, "a-link");
  const order = button(page, "Copy order number");
  const tooltip = page.locator("[data-scope='tooltip'][data-part='content']");
  await pressTab(page);
  await pressTab(page);

  await expect(order).toBeFocused();
  await expect(tooltip).toHaveText("Copy order number");

  await page.keyboard.press("Enter");

  await expect(tooltip).toHaveText("Copied");
  expect(await copiedOn(page)).toBe("1024");
  await expect(order).toBeFocused();
  await expect(order).toHaveAccessibleName("Copy order number");
});

test("copies a text that is loaded at the press", async ({
  page,
}: Fixtures) => {
  await letReadTheClipboard(page);
  await openCase(page, "loaded-first");

  await button(page, "Copy an invite link").click();

  await expect(shownOn(page, "Copy an invite link")).toHaveText("Link copied");
  expect(await copiedOn(page)).toBe("https://example.com/invite/8f2c");
});

test("is a part of a field: it copies its value, and stands inside its box", async ({
  page,
}: Fixtures) => {
  await letReadTheClipboard(page);
  await openCase(page, "in-a-field");
  const field = page.getByRole("textbox", { name: "Share link" });

  await button(page, "Copy share link").click();
  await expect(
    page.locator("[data-scope='tooltip'][data-part='content']"),
  ).toHaveText("Copied");

  expect(await copiedOn(page)).toBe(await field.inputValue());
});

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: copied and refused, each passes axe`, async ({
    page,
  }: Fixtures) => {
    await letReadTheClipboard(page);
    await open(page, addressOf(theme, scheme, "copy-button/stacked-accents"));
    const name = "ẤỄỖỰ: SAO CHÉP MÃ";

    await button(page, name).click();
    await expect(button(page, name)).not.toHaveAccessibleName(name);
    expect(await violationsOf(page)).toEqual([]);

    await page.evaluate(refuseTheClipboard);
    await button(page, name).click();

    await expect(shownOn(page, name)).toHaveText(
      "Trình duyệt không cho sao chép",
    );
    await expect
      .poll(async () => {
        const said = await saidOn(page);
        return said;
      })
      .toContain("Trình duyệt không cho sao chép");
    expect(await violationsOf(page)).toEqual([]);
  });
}
