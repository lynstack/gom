/** The panel behind the button of the header: how a browser test opens it, and changes the site with it. */
import type { Locator, Page } from "@playwright/test";

/** The panel of how the site looks, opened by its button. */
async function openAppearance(page: Page): Promise<Locator> {
  await page.getByRole("button", { name: /^Appearance/u }).click();
  return page.getByRole("dialog", { name: "Appearance" });
}

/** Goes to the page in the theme of `name`, as it reads in the panel, which then opens again. */
async function changeTheme(page: Page, name: string): Promise<void> {
  const appearance = await openAppearance(page);
  await appearance.getByRole("link", { name }).click();
}

/** Chooses the color scheme `name`, and closes the panel. */
async function changeScheme(page: Page, name: string): Promise<void> {
  const appearance = await openAppearance(page);
  await appearance.getByText(name, { exact: true }).click();
  await page.keyboard.press("Escape");
}

export { changeScheme, changeTheme, openAppearance };
