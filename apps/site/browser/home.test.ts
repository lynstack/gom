/**
 * The first page of the site: what Gốm is and how to install it, its
 * components at work in a showcase that a reader can use and re-theme
 * where they are, a form beside its own code, and a card for a few of
 * the components, whose code loads when it is about to be seen.
 */
import type { Locator, Page, Request } from "@playwright/test";
import { colorOf, open, overflowOf, test, violationsOf } from "./site.ts";
import {
  copiedOn,
  letReadTheClipboard,
  saidOn,
  shownAsItLeaves,
} from "./pages.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The panel of the showcase whose title is `title`. */
function panelOf(page: Page, title: string): Locator {
  return page.getByRole("region", { exact: true, name: title });
}

/** The toast that says `words`. */
function toastOf(page: Page, words: string): Locator {
  return page.locator("[data-gom-toaster]").getByText(words, { exact: true });
}

/** How far down the page is scrolled, in px. */
async function scrolledOn(page: Page): Promise<number> {
  const down = await page.evaluate(() => globalThis.scrollY);
  return down;
}

test.describe("the top of the first page", () => {
  test("has the one heading of the page, the way to the installation and to every component, and where the project is read", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const main = page.getByRole("main");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText([
      "Shaped once, used everywhere.",
    ]);
    await expect(
      main.getByRole("link", { exact: true, name: "Get started" }),
    ).toHaveAttribute("href", "/jade/docs/start/installation");
    await expect(
      main.getByRole("link", { exact: true, name: "Browse components" }),
    ).toHaveAttribute("href", "/jade/components");
    await expect(
      main.getByRole("link", { exact: true, name: "GitHub" }),
    ).toHaveAttribute("href", "https://github.com/lynstack/gom");
    await expect(
      main.getByRole("link", { exact: true, name: "npm" }),
    ).toHaveAttribute(
      "href",
      "https://www.npmjs.com/package/@lynstack/gom-react",
    );
  });

  test("gives the command that installs the library for each package manager, behind its tab, by a press and by the arrows", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const managers = page.getByRole("tablist", { name: "Package manager" });
    const command = managers
      .locator("xpath=..")
      .locator("[role=tabpanel][data-selected]");

    await expect(managers.getByRole("tab")).toHaveText([
      "pnpm",
      "npm",
      "yarn",
      "bun",
    ]);
    await expect(command).toHaveText("$ pnpm add @lynstack/gom-react");

    await managers.getByRole("tab", { name: "yarn" }).click();

    await expect(command).toHaveText("$ yarn add @lynstack/gom-react");

    await page.keyboard.press("ArrowLeft");

    await expect(command).toHaveText("$ npm install @lynstack/gom-react");

    await page.keyboard.press("End");

    await expect(command).toHaveText("$ bun add @lynstack/gom-react");
  });

  test("copies the command of the tab that shows, without the sign before it, and says so", async ({
    page,
  }: Fixtures) => {
    await letReadTheClipboard(page);
    await open(page, "/jade");

    await page.getByRole("tab", { name: "npm", exact: true }).click();
    // The panel of the tab before is in the page for a moment more, with
    // a button of the same name.
    await page
      .getByRole("tabpanel", { name: "npm", exact: true })
      .getByRole("button", { name: "Copy the command" })
      .click();

    await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
    expect(await copiedOn(page)).toBe("npm install @lynstack/gom-react");
    await expect
      .poll(async () => {
        const said = await saidOn(page);
        return said;
      })
      .toStrictEqual(["Copied the command"]);
  });
});

test.describe("the showcase of the first page", () => {
  test("is the components themselves: a change marks the form unsaved, and saving it says so in a toast", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const settings = panelOf(page, "Voice settings");

    await expect(settings.getByText("Saved", { exact: true })).toBeVisible();

    await settings.getByRole("switch", { name: "Autoplay" }).press("Space");

    await expect(settings.getByText("Unsaved", { exact: true })).toBeVisible();

    await settings.getByRole("button", { name: "Save changes" }).click();

    await expect(toastOf(page, "Changes saved")).toBeVisible();
    await expect(settings.getByText("Saved", { exact: true })).toBeVisible();
  });

  test("says that the name of the voice is missing once it is empty, and saves nothing then", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const settings = panelOf(page, "Voice settings");
    const name = settings.getByRole("textbox", { name: "Voice name" });

    await name.fill("");

    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveAccessibleDescription(
      /Enter a name for the voice\./u,
    );
    await expect(
      settings.getByRole("button", { name: "Save changes" }),
    ).toBeDisabled();

    await settings.getByRole("button", { name: "Reset" }).click();

    await expect(name).toHaveValue("Giọng của Ánh");
    await expect(name).not.toHaveAttribute("aria-invalid", "true");
  });

  test("leads from a menu to a dialog that asks, and from its answer to a toast that undoes it", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const team = panelOf(page, "Team");
    const members = team.getByRole("listitem");

    await expect(members).toHaveCount(3);

    await team
      .getByRole("button", { name: "Options for Trần Quốc Đạt" })
      .click();
    await page.getByRole("menuitem", { name: "Remove from the team…" }).click();
    const question = page.getByRole("alertdialog");

    await expect(question).toHaveAccessibleName("Remove Trần Quốc Đạt?");
    expect(
      await shownAsItLeaves(
        question,
        question.getByRole("button", { name: "Remove" }),
      ),
    ).toStrictEqual(["384px, Remove Trần Quốc Đạt?"]);

    await expect(members).toHaveCount(2);
    await expect(team).not.toContainText("Trần Quốc Đạt");

    await page
      .locator("[data-gom-toaster]")
      .getByRole("button", { name: "Undo" })
      .click();

    await expect(members).toHaveCount(3);
    await expect(team).toContainText("Trần Quốc Đạt");
  });

  test("formats its sentence by toggle buttons in one toolbar, where the arrows move, and shows a loading state on demand", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const note = panelOf(page, "Note");
    const sentence = note.locator("p[lang=vi]");
    const loading = panelOf(page, "Loading");

    await expect(sentence).toHaveCSS("font-weight", "600");

    await note.getByRole("button", { name: "Bold" }).click();

    await expect(sentence).toHaveCSS("font-weight", "400");

    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");

    await expect(note.getByRole("button", { name: "Italic" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(sentence).toHaveCSS("font-style", "italic");
    await expect(loading.locator("[aria-busy=true]")).toBeVisible();

    await loading.getByRole("switch").press("Space");

    await expect(loading.locator("[aria-busy=true]")).toHaveCount(0);
    await expect(loading).toContainText("Up to date");
  });

  test("changes the theme of the page where the reader is, with the focus kept on the switch, and changes it back", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const themes = page.getByRole("combobox", { name: "Theme" });
    const jade = await colorOf(page, "primary");

    // By keyboard: a click of Playwright may scroll the page on its own.
    await themes.focus();
    await page.keyboard.press("Enter");

    await expect(page.getByRole("option", { name: "Jade" })).toBeVisible();

    const down = await scrolledOn(page);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/violet$/u);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "violet");
    await expect(themes).toBeFocused();
    await expect(themes).toHaveText("Violet");
    expect(await colorOf(page, "primary")).not.toBe(jade);
    expect(await scrolledOn(page)).toBe(down);

    await themes.click();
    await page.getByRole("option", { name: "Jade" }).click();

    await expect(page).toHaveURL(/\/jade$/u);
    await expect(themes).toBeFocused();
    await expect(themes).toHaveText("Jade");
    // The sheet of the theme before is gone with it: the page has the
    // colors of the theme that its address names.
    expect(await colorOf(page, "primary")).toBe(jade);
  });

  test("changes the color scheme of the page, as the switch of the header does", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const schemes = page.getByRole("radiogroup", { name: "Color scheme" });

    await expect(schemes.getByRole("radio", { name: "System" })).toBeChecked();

    await schemes.getByText("Dark", { exact: true }).click();

    await expect(page.locator("html")).toHaveClass(/\bdark\b/u);

    await schemes.getByText("Light", { exact: true }).click();

    await expect(page.locator("html")).not.toHaveClass(/\bdark\b/u);
  });
});

test.describe("the form beside its code", () => {
  test("runs the file that the page shows: the name that its code refuses is refused", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const sample = page
      .locator("section")
      .filter({ hasText: "Write the form, not the plumbing" });
    const name = sample.getByRole("textbox", { name: "Display name" });

    await expect(sample.locator("pre")).toContainText(
      'const TAKEN = new Set(["Ánh", "Đạt"]);',
    );

    await name.fill("Ánh");

    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveAccessibleDescription(
      /This name is already taken\./u,
    );

    await name.fill("Lan");
    await sample.getByRole("button", { name: "Save changes" }).click();

    await expect(toastOf(page, "Saved as Lan")).toBeVisible();
  });
});

test.describe("the components of the first page", () => {
  test("are one of each group, each a card that leads to its page, with the way to them all", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");
    const part = page
      .locator("section")
      .filter({ hasText: "components, one family" });

    await expect(part.getByRole("article").getByRole("link")).toHaveText([
      "Button",
      "TextField",
      "Banner",
      "Dialog",
      "Avatar",
      "Tabs",
    ]);
    await expect(
      part.getByRole("link", { name: "All components" }),
    ).toHaveAttribute("href", "/jade/components");
    // What a page says first is Markdown: a link in it is shown as its
    // words.
    await expect(part).not.toContainText("](");
  });

  test("load the code of what they show when they are about to be seen, and not with the page", async ({
    page,
  }: Fixtures) => {
    const loaded: string[] = [];
    page.on("request", (asked: Readonly<Request>) => {
      if (asked.resourceType() === "script") {
        loaded.push(asked.url());
      }
    });
    await open(page, "/jade");
    await page.waitForLoadState("networkidle");
    const card = page.getByRole("article").filter({ hasText: "Banner" });
    const before = loaded.length;

    await expect(card.locator("[data-near]")).toHaveCount(0);

    await card.scrollIntoViewIfNeeded();

    await expect(card.locator("[data-near]")).toContainText(
      "The invitation was sent to 3 people.",
    );
    expect(loaded.length).toBeGreaterThan(before);
  });

  test("the whole page fails no rule of axe once every part of it has been seen", async ({
    page,
  }: Fixtures) => {
    await open(page, "/violet?scheme=dark");

    await page
      .getByRole("article")
      .filter({ hasText: "Avatar" })
      .scrollIntoViewIfNeeded();

    await expect(page.locator("[data-near]")).toHaveCount(5);
    await expect(page.locator("[data-near] [role=alert]")).toHaveCount(0);
    expect(await violationsOf(page)).toStrictEqual([]);
  });
});

test.describe("on a phone", () => {
  test("the first page fits 320 px with no horizontal scroll, its code scrolling within itself @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade");

    await page.getByRole("contentinfo").scrollIntoViewIfNeeded();

    expect(await overflowOf(page.locator("html"))).toBe(0);
    await expect(
      page.getByRole("region", { exact: true, name: "Team" }),
    ).toBeVisible();
  });
});
