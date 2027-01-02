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
import type { Scheme, Theme } from "./site.ts";
import { readOnEach, violationsInside } from "./pages.ts";
import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { pressTab } from "./engines.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The page of the cases of each component, as the page that leads to them all names it: `button`. */
async function componentsOn(page: Page): Promise<readonly string[]> {
  const addresses = await page
    .locator("main li a")
    .evaluateAll((links: readonly Element[]) =>
      links.map(
        (link: Element) => link.getAttribute("href")?.split("/").at(-1) ?? "",
      ),
    );
  return addresses;
}

/**
 * The cases that the page of a component does not show as they are, each
 * by its address, and that are so read on the page that draws each alone:
 * a component that draws a page stands still there, and takes no press,
 * and one that needs the width of a page is only named.
 */
async function apartOn(page: Page): Promise<readonly string[]> {
  const addresses = await page
    .locator("[data-still], [data-alone]")
    .evaluateAll((apart: readonly Element[]) =>
      apart.map((one: Element) =>
        one instanceof HTMLElement
          ? (one.dataset["still"] ?? one.dataset["alone"] ?? "")
          : "",
      ),
    );
  return addresses;
}

/**
 * The quarters of the components: a walk takes one, since all of them
 * are more than the time of a test on a machine of two cores.
 */
const QUARTERS = [1, 2, 3, 4] as const;

type Quarter = (typeof QUARTERS)[number];

/** The components of `all` that are in `quarter`: every fourth, which shares out the few that take long. */
function within(all: readonly string[], quarter: Quarter): readonly string[] {
  return all.filter(
    (_component: string, at: number) => at % QUARTERS.length === quarter - 1,
  );
}

/** Which cases a walk reads: those of which components, and in which look. */
interface Walk {
  readonly quarter: Quarter;
  readonly scheme: Scheme;
  readonly theme: Theme;
}

/** What the page of a component tells a walk: the cases it draws apart, and what is wrong on it. */
interface Shown {
  readonly apart: readonly string[];
  readonly wrong: readonly string[];
}

/** What a walk over the cases found wrong, and how many components it read. */
interface Walked {
  readonly components: number;
  readonly wrong: readonly string[];
}

/**
 * What `read` finds wrong in every case of every component of `quarter`, in
 * `theme` and `scheme`: on the page of each component, whose cases are in a
 * `figure` each, then on the page of each case that is drawn apart, whose
 * case is in `main`.
 */
async function walkEveryCase(
  page: Page,
  { quarter, scheme, theme }: Walk,
  read: (tab: Page, cases: "figure" | "main") => Promise<readonly string[]>,
): Promise<Walked> {
  async function readAt(
    tab: Page,
    address: string,
    cases: "figure" | "main",
  ): Promise<readonly string[]> {
    await open(tab, addressOf(theme, scheme, address));
    await expect(tab.locator(cases).first()).toBeVisible();
    const found = await read(tab, cases);
    return found.map((line: string) => `${address}: ${line}`);
  }

  await open(page, addressOf(theme, scheme));
  const components = within(await componentsOn(page), quarter);
  const shown = await readOnEach(
    page,
    components,
    async (tab: Page, address: string) => {
      const wrong = await readAt(tab, address, "figure");
      return { apart: await apartOn(tab), wrong };
    },
  );
  const apart = shown.flatMap((one: Shown) => one.apart);
  const alone = await readOnEach(
    page,
    apart,
    async (tab: Page, address: string) => {
      const wrong = await readAt(tab, address, "main");
      return wrong;
    },
  );
  return {
    components: components.length,
    wrong: [...shown.flatMap((one: Shown) => one.wrong), ...alone.flat()],
  };
}

/**
 * In `page`: each control of a case that is smaller than a finger, as
 * its name and its size. What a finger presses of a switch is its row,
 * the label that holds it, of a radio button its line or its card, the
 * label that holds it too, of a file input the area, the label that
 * holds it, and of a field its input, whatever is typed in it. Of a
 * combobox, and of a field with something beside its text, it is the box
 * around its input, which hands on a press beside it. A button whose `::after` reaches past it takes a press there too. A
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
        "input:not([type='checkbox'], [type='radio'], [type='file'], [type='hidden'], [role='combobox'], [data-part='control'][role='presentation'] > *)",
      ),
    )
    .or(frames.locator("[data-part='control']:has(input[role='combobox'])"))
    .or(frames.locator("[data-part='control'][role='presentation']"))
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

for (const [theme, scheme] of PAGES) {
  for (const quarter of QUARTERS) {
    test(`${theme} ${scheme}: no rule of axe fails in any case of quarter ${quarter} of the components, and each page of cases has one heading and one Toaster`, async ({
      page,
    }: Fixtures) => {
      // Axe reads a page for each component, and for each case drawn apart.
      test.slow();
      const walked = await walkEveryCase(
        page,
        { quarter, scheme, theme },
        async (tab: Page, cases: "figure" | "main") => {
          const headings = await tab.locator("h1:not([inert] *)").count();
          const toasters = await tab.locator("[data-gom-toaster]").count();
          return [
            ...(cases === "figure" && headings !== 1
              ? [`${headings} headings`]
              : []),
            ...(toasters === 1 ? [] : [`${toasters} Toasters`]),
            ...(await violationsInside(tab)),
          ];
        },
      );

      expect(walked.components).toBeGreaterThan(5);
      expect(walked.wrong).toStrictEqual([]);
      // The page that leads to them, with what stands around each.
      expect(await violationsOf(page)).toStrictEqual([]);
    });

    test(`${theme} ${scheme}: every case of quarter ${quarter} of the components fits 320 px with no horizontal scroll, and each of its controls is at least 44 px each way on a coarse pointer @coarse`, async ({
      page,
    }: Fixtures) => {
      // A page for each component, and for each case drawn apart.
      test.slow();
      const walked = await walkEveryCase(
        page,
        { quarter, scheme, theme },
        async (tab: Page, cases: "figure" | "main") => {
          const past = await overflowOf(tab.locator("html"));
          return [
            ...(past > 0 ? [`${past} px too wide`] : []),
            ...(await smallIn(tab, cases)),
          ];
        },
      );

      expect(walked.components).toBeGreaterThan(5);
      expect(walked.wrong).toStrictEqual([]);
    });
  }
}

test("the walk reads each case of a table of data, and of a component that draws a page, on the page that draws it alone", async ({
  page,
}: Fixtures) => {
  await open(page, addressOf("jade", "light", "data-table"));

  expect(await apartOn(page)).toContain("data-table/orders");

  await open(page, addressOf("jade", "light", "status-screen"));

  expect(await apartOn(page)).toContain("status-screen/failed");
});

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
