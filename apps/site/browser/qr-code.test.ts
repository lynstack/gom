/**
 * The contract of QrCode, on the cases the site draws: what a scanner
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { PAGES, addressOf, colorOf, open, test } from "./site.ts";
import { expect } from "@playwright/test";
import { forceColors } from "./engines.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The code of the example of a link. */
function codeOf(page: Page): Locator {
  return page.getByRole("img", { name: "QR code of the link to this note" });
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: it is black on white, 208 px each way`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "qr-code/a-link"));
    const code = codeOf(page);

    await expect(code).toHaveCSS(
      "background-color",
      await colorOf(page, "color-qr"),
    );
    await expect(code.locator("path")).toHaveCSS(
      "fill",
      await colorOf(page, "color-qr-foreground"),
    );
    await expect(code).toHaveCSS("width", "208px");
    await expect(code).toHaveCSS("height", "208px");
    await expect(code.locator("svg")).toHaveCSS("width", "208px");
  });
}

test("a small one is 96 px each way, in a row that is short", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "qr-code/small"));
  const code = page.getByRole("img", { name: "QR code of the app's page" });

  await expect(code).toHaveCSS("width", "96px");
  await expect(code).toHaveCSS("height", "96px");
});

test("forced colors leave it black on white", async ({ page }: Fixtures) => {
  await open(page, addressOf("jade", "dark", "qr-code/a-link"));
  const light = await colorOf(page, "color-qr");
  const dark = await colorOf(page, "color-qr-foreground");

  await forceColors(page);

  await expect(codeOf(page)).toHaveCSS("background-color", light);
  await expect(codeOf(page).locator("path")).toHaveCSS("fill", dark);
});
