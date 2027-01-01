/**
 * What holds for every case of every component, in each theme and scheme:
 * the rules of axe, and a page that fits a phone.
 */
import {
  PAGES,
  addressOf,
  open,
  overflowOf,
  standsStill,
  test,
  violationsOf,
} from "./site.ts";
import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { pressTab } from "./engines.ts";
import { readOnEach } from "./pages.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/**
 * The cases that the page of every case shows standing still, each by
 * its address: a component that draws a page. Nothing of one is read
 * there, or takes a press, so each is checked on the page that draws it
 * alone.
 */
async function stillOn(page: Page): Promise<readonly string[]> {
  const addresses = await page
    .locator("[data-still]")
    .evaluateAll((stills: readonly Element[]) =>
      stills.map((still: Element) =>
        still instanceof HTMLElement ? (still.dataset["still"] ?? "") : "",
      ),
    );
  return addresses;
}

/**
 * In `page`: each control of a case that is smaller than a finger, as
 * its name and its size. What a finger presses of a switch is its row,
 * the label that holds it, of a radio button its line or its card, the
 * label that holds it too, of a file input the area, the label that
 * holds it, and of a field its input, whatever is typed in it. Of a
 * combobox it is the box around its input, which hands on a press beside
 * it. A button whose `::after` reaches past it takes a press there too. A
 * file input that is `hidden` is pressed by a button, which is read as
 * one. Playwright gives a file input the role of a button.
 */
async function smallIn(page: Page, cases: string): Promise<readonly string[]> {
  const frames = page.locator(cases);
  const small = await frames
    .getByRole("button")
    .and(frames.locator(":not(input[type='file'])"))
    .or(frames.getByRole("tab"))
    .or(frames.locator("label").filter({ has: page.getByRole("switch") }))
    .or(frames.locator("label").filter({ has: page.getByRole("radio") }))
    .or(frames.locator("label:has(> input[type='file'])"))
    .or(frames.locator("input[type='file']:not([hidden], label *)"))
    .or(
      frames.locator(
        "input:not([type='checkbox'], [type='radio'], [type='file'], [type='hidden'], [role='combobox'])",
      ),
    )
    .or(frames.locator("[data-part='control']:has(input[role='combobox'])"))
    .evaluateAll((controls: readonly Element[]) =>
      controls
        .map((control: Element) => {
          const box = control.getBoundingClientRect();
          const after = getComputedStyle(control, "::after");
          // It has a size in px only where it is drawn.
          const reaches = after.position === "absolute";
          const [width, height] = reaches
            ? [
                Number(after.width.replace("px", "")),
                Number(after.height.replace("px", "")),
              ]
            : [0, 0];
          return {
            height: Math.max(box.height, height),
            name: `${control.tagName.toLowerCase()} ${control.textContent}`,
            width: Math.max(box.width, width),
          };
        })
        .filter(
          ({ height, width }: Readonly<Record<"height" | "width", number>>) =>
            width < 44 || height < 44,
        )
        .map(
          ({
            height,
            name,
            width,
          }: {
            readonly height: number;
            readonly name: string;
            readonly width: number;
          }) => `${name}: ${width} by ${height}`,
        ),
    );
  return small;
}

/**
 * The cases that the page of every case only names, each by its
 * address: a component that needs the width of a page. Each is checked
 * on the page that draws it alone.
 */
async function aloneOn(page: Page): Promise<readonly string[]> {
  const addresses = await page
    .locator("[data-alone]")
    .evaluateAll((named: readonly Element[]) =>
      named.map((one: Element) =>
        one instanceof HTMLElement ? (one.dataset["alone"] ?? "") : "",
      ),
    );
  return addresses;
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: no rule of axe fails in any case that a page draws alone for its width`, async ({
    page,
  }: Fixtures) => {
    // Axe reads a page for each case.
    test.slow();
    await open(page, addressOf(theme, scheme));
    const alone = await aloneOn(page);
    const failed = await readOnEach(
      page,
      alone,
      async (tab: Page, address: string) => {
        await open(tab, addressOf(theme, scheme, address));
        const found = await violationsOf(tab);
        return found.map((line: string) => `${address}: ${line}`);
      },
    );

    expect(alone.length).toBeGreaterThan(0);
    expect(failed.flat()).toStrictEqual([]);
  });

  test(`${theme} ${scheme}: every case that a page draws alone fits 320 px, and each of its controls is at least 44 px each way @coarse`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme));
    const alone = await aloneOn(page);
    const wrong = await readOnEach(
      page,
      alone,
      async (tab: Page, address: string) => {
        await open(tab, addressOf(theme, scheme, address));
        const past = await overflowOf(tab.locator("html"));
        const small = await smallIn(tab, "main");
        return [...(past > 0 ? [`${past} px too wide`] : []), ...small].map(
          (line: string) => `${address}: ${line}`,
        );
      },
    );

    expect(alone.length).toBeGreaterThan(0);
    expect(wrong.flat()).toStrictEqual([]);
  });

  test(`${theme} ${scheme}: no rule of axe fails in any case`, async ({
    page,
  }: Fixtures) => {
    // Axe reads every case of every component on one page: Firefox
    // takes most of the time of a test for it, and more on a busy
    // machine.
    test.slow();
    await open(page, addressOf(theme, scheme));
    await expect(page.locator("figure").first()).toBeVisible();

    expect(await violationsOf(page)).toStrictEqual([]);

    const stills = await stillOn(page);
    const failed = await readOnEach(
      page,
      stills,
      async (tab: Page, address: string) => {
        await open(tab, addressOf(theme, scheme, address));
        const found = await violationsOf(tab);
        return found.map((line: string) => `${address}: ${line}`);
      },
    );

    expect(stills.length).toBeGreaterThan(0);
    expect(failed.flat()).toStrictEqual([]);
  });

  test(`${theme} ${scheme}: every case fits 320 px with no horizontal scroll @coarse`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme));
    await expect(page.locator("figure").first()).toBeVisible();

    const widths = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.clientWidth,
    ]);

    expect(widths).toStrictEqual([320, 320]);
  });

  test(`${theme} ${scheme}: every control is at least 44 px each way on a coarse pointer @coarse`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme));
    await expect(page.locator("figure").first()).toBeVisible();

    expect(await smallIn(page, "figure")).toStrictEqual([]);

    const stills = await stillOn(page);
    const small = await readOnEach(
      page,
      stills,
      async (tab: Page, address: string) => {
        await open(tab, addressOf(theme, scheme, address));
        const found = await smallIn(tab, "main");
        return found.map((line: string) => `${address}: ${line}`);
      },
    );

    expect(stills.length).toBeGreaterThan(0);
    expect(small.flat()).toStrictEqual([]);
  });
}

test("a tooltip that shows is outside every landmark, and fails no rule of axe: it is read from its control", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "tooltip/description"));
  await pressTab(page);
  await standsStill(page.getByRole("tooltip"));

  expect(await violationsOf(page)).toStrictEqual([]);

  await page.evaluate(() => {
    const stray = document.createElement("p");
    stray.id = "stray";
    stray.textContent = "Lạc";
    document.body.append(stray);
  });

  expect(await violationsOf(page)).toStrictEqual(["region: #stray"]);
});

test("what is drawn outside every landmark fails axe, but for an open menu, which has the focus as a dialog does", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "menu/actions"));
  await page.getByRole("button", { name: "Options" }).click();
  await standsStill(page.getByRole("menu"));

  expect(await violationsOf(page)).toStrictEqual([]);

  await page.evaluate(() => {
    const stray = document.createElement("p");
    stray.id = "stray";
    stray.textContent = "Lạc";
    document.body.append(stray);
  });

  expect(await violationsOf(page)).toStrictEqual(["region: #stray"]);
});

test("the open list of a select is outside every landmark, and fails no rule of axe: it has the focus as an open menu does", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "select/chosen"));
  await page.getByRole("combobox", { name: "Ngôn ngữ" }).click();
  await standsStill(page.getByRole("listbox"));

  expect(await violationsOf(page)).toStrictEqual([]);

  await page.evaluate(() => {
    const stray = document.createElement("p");
    stray.id = "stray";
    stray.textContent = "Lạc";
    document.body.append(stray);
  });

  expect(await violationsOf(page)).toStrictEqual(["region: #stray"]);
});

test("a case in Vietnamese says so around what it draws, for a screen reader, and an example, which is in English as the page is, says nothing", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "button/primary"));

  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.locator("[lang='vi']").getByRole("button", { name: "Lưu thay đổi" }),
  ).toBeVisible();

  await open(page, addressOf("jade", "light", "button/variants"));

  await expect(
    page.getByRole("button", { name: "Save changes" }),
  ).toBeVisible();
  await expect(page.locator("[lang='vi']")).toHaveCount(0);
});

test("a class that only an example writes, for its layout, reaches the stylesheet, as one that a case writes does", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "text-field/beside-a-button"));

  await expect(
    page.getByRole("textbox", { name: "Written as" }).locator("xpath=../.."),
  ).toHaveCSS("max-width", "384px");

  await open(page, addressOf("jade", "light", "text-field/long-label"));

  await expect(page.getByRole("textbox").locator("xpath=../..")).toHaveCSS(
    "max-width",
    "288px",
  );
});
