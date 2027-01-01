/**
 * The docs as a coding agent reads them: the list of the pages, each
 * page as the Markdown it is written in, and the buttons that copy.
 */
import {
  SITE,
  copiedOn,
  docAddresses,
  docOf,
  foundIn,
  letReadTheClipboard,
  refuseTheClipboard,
  saidOn,
} from "./pages.ts";
import { open, test } from "./site.ts";
import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

test.describe("llms.txt", () => {
  test("names what Gốm is, then every page of the docs once, under the heading of its part, with what it says first and a link to its Markdown", async ({
    page,
  }: Fixtures) => {
    const answer = await page.request.get("/llms.txt");
    const text = await answer.text();
    const linked = foundIn(
      text,
      String.raw`^- \[[^\]]+\]\((?<found>[^)]+)\): \S`,
    );
    const pages = await docAddresses(page);

    expect(answer.headers()["content-type"]).toBe("text/plain; charset=utf-8");
    expect(text).toMatch(/^# Gốm\n\n> Tokens, themes/u);
    expect(text.match(/^## .+$/gmu)).toStrictEqual([
      "## Get started",
      "## Guides",
      "## Foundations",
      "## Components",
      "## Contributing",
    ]);
    expect(text).toContain(
      `- [Sheet](${SITE}/docs/components/sheet.md): A sheet is a Dialog that comes up`,
    );
    // The rules come before the pages.
    expect(text.split("\n## ")[0]).toContain("The package has no root entry.");
    // A tag that is code is a word of the page, and a page says what it is in a whole sentence.
    expect(text).toContain("by setting one class, dark, on <html>.");
    expect(text).not.toMatch(/^- \[.+:$/mu);
    expect(linked.toSorted()).toStrictEqual(
      pages
        .map(
          (address: string) =>
            `${address.replace("/teal/docs/", `${SITE}/docs/`)}.md`,
        )
        .toSorted(),
    );
  });

  test("each of its links is a page as plain Markdown, with no tag that only the site draws", async ({
    page,
  }: Fixtures) => {
    const list = await page.request.get("/llms.txt");
    const linked = foundIn(
      await list.text(),
      String.raw`\]\((?<found>[^)]+\.md)\)`,
    );

    const wrong = await Promise.all(
      linked.map(async (href: string) => {
        const answer = await page.request.get(href.replace(SITE, ""));
        const text = await answer.text();
        const right =
          answer.status() === 200 &&
          answer.headers()["content-type"] === "text/markdown; charset=utf-8" &&
          text.startsWith("# ") &&
          !/^<\/?(?:Anatomy|Dont|Do|Example|Guide|Import|Props|Rules|Spec|Views)\b/mu.test(
            text,
          );
        return right ? [] : [href];
      }),
    );

    expect(linked.length).toBeGreaterThan(30);
    expect(wrong.flat()).toStrictEqual([]);

    const sheet = await page.request.get("/docs/components/sheet.md");

    expect(await sheet.text()).toContain(
      "A sheet is a [Dialog](dialog.md) that comes up",
    );
  });
});

test.describe("the Markdown of a component", () => {
  test("is its guide, and names the file of its spec, which the site serves too", async ({
    page,
  }: Fixtures) => {
    const guide = await page.request.get("/docs/components/sheet.md");
    const spec = await page.request.get("/docs/components/sheet.spec.md");
    const [guideSays, specSays] = [await guide.text(), await spec.text()];

    expect(guideSays).toContain("\n## Props\n");
    expect(guideSays).not.toContain("\n## Spec\n");
    expect(guideSays).toContain("[its spec](sheet.spec.md#spec)");
    expect(spec.status()).toBe(200);
    expect(specSays).toMatch(/^# Sheet\n\n## Spec\n/u);
  });

  test("is named in the head of its page, in any theme", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("violet", "components/sheet"));

    await expect(
      page.locator("link[rel='alternate'][type='text/markdown']"),
    ).toHaveAttribute("href", `${SITE}/docs/components/sheet.md`);
  });
});

test.describe("the button that copies a page", () => {
  test("copies the page as its Markdown, says so for a moment, and tells a screen reader", async ({
    page,
  }: Fixtures) => {
    await letReadTheClipboard(page);
    await open(page, docOf("jade", "components/sheet"));
    const markdown = await page.request.get("/docs/components/sheet.md");

    await page.getByRole("button", { name: "Copy page as Markdown" }).click();

    await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
    expect(await copiedOn(page)).toBe(await markdown.text());
    await expect
      .poll(async () => {
        const said = await saidOn(page);
        return said;
      })
      .toStrictEqual(["Copied the page as Markdown"]);
    await expect(
      page.getByRole("button", { name: "Copy page as Markdown" }),
    ).toBeVisible();
  });

  test("says that it could not, in a toast, when the browser refuses", async ({
    page,
  }: Fixtures) => {
    await page.addInitScript(refuseTheClipboard);
    await open(page, docOf("jade", "components/sheet"));

    await page.getByRole("button", { name: "Copy page as Markdown" }).click();

    await expect(
      page.getByText("Couldn’t copy", { exact: true }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Copied" })).toHaveCount(0);
  });
});

test.describe("the button that copies a block of code", () => {
  test("copies the code, says so for a moment, and tells a screen reader", async ({
    page,
  }: Fixtures) => {
    await letReadTheClipboard(page);
    await open(page, docOf("jade", "components/tabs"));
    const block = page.getByRole("article").locator("pre").first();

    await block.hover();
    await page.getByRole("button", { name: "Copy the code" }).first().click();

    await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
    expect(await copiedOn(page)).toBe(
      'import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";',
    );
    await expect
      .poll(async () => {
        const said = await saidOn(page);
        return said;
      })
      .toStrictEqual(["Copied the code"]);
  });

  test("says that it could not, in a toast, when the browser refuses, and throws nothing", async ({
    page,
  }: Fixtures) => {
    await page.addInitScript(refuseTheClipboard);
    await open(page, docOf("jade", "components/tabs"));

    await page.getByRole("article").locator("pre").first().hover();
    await page.getByRole("button", { name: "Copy the code" }).first().click();

    await expect(
      page.getByText("Couldn’t copy", { exact: true }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Copied" })).toHaveCount(0);
  });
});
