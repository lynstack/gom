/**
 * The site as a browser test meets it: the address of each page, and
 * what a test reads from one.
 */
import type { Locator, Page } from "@playwright/test";
import { test as base, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { logOf } from "./page-log.ts";

/** What Playwright hands a fixture that stands in for the page. */
type UsePage = (page: Page) => Promise<void>;

/** What a test of the site can set for itself, with `test.use`. */
interface Options {
  /** Words of each error that the page is expected to log: the browser logs an answer of 404. */
  readonly expected: readonly string[];
}

/**
 * A test of the site. It fails when the page logs an error or a warning
 * that it does not expect, or throws: so does a page that the browser
 * does not draw as the server drew it, which React says there.
 */
const test = base.extend<Options>({
  expected: [[], { option: true }],
  page: async (
    { expected, page }: { readonly page: Page } & Options,
    handOn: UsePage,
  ): Promise<void> => {
    const logged = logOf(page, expected);
    await handOn(page);
    expect(await logged()).toStrictEqual([]);
  },
});

type Theme = "jade" | "teal" | "violet";
type Scheme = "dark" | "light";

const THEMES: readonly Theme[] = ["teal", "jade", "violet"];

/** A page of the site for each theme in each scheme. */
const PAGES: readonly (readonly [Theme, Scheme])[] = THEMES.flatMap(
  (theme: Theme) => [[theme, "light"] as const, [theme, "dark"] as const],
);

/**
 * The address of the page that draws one case alone, `button/primary`, or
 * the cases of one component, `button`, or that leads to them all when
 * none is named.
 */
function addressOf(theme: Theme, scheme: Scheme, address?: string): string {
  const page = `/${theme}/cases${address === undefined ? "" : `/${address}`}`;
  return scheme === "dark" ? `${page}?scheme=dark` : page;
}

/**
 * Opens a page of the site, and waits until its document says that every
 * control answers (`ready-mark.tsx`), and for its fonts, so that what is
 * measured is what a person sees.
 */
async function open(page: Page, address: string): Promise<void> {
  await page.goto(address);
  await page.locator("html[data-ready]").waitFor();
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}

/** The color that the page's theme gives `token`, as the browser computes a color. */
async function colorOf(page: Page, token: string): Promise<string> {
  const computed = await page.evaluate((name: string) => {
    const probe = document.createElement("span");
    probe.style.color = `var(--${name})`;
    document.body.append(probe);
    const { color } = getComputedStyle(probe);
    probe.remove();
    return color;
  }, token);
  return computed;
}

/** The color of `token` laid at `percent` of its opacity, as the browser computes one. */
async function tintOf(
  page: Page,
  token: string,
  percent: number,
): Promise<string> {
  const computed = await page.evaluate(
    ([name, opacity]: readonly [string, number]) => {
      const probe = document.createElement("span");
      probe.style.color = `color-mix(in oklab, var(--${name}) ${opacity}%, transparent)`;
      document.body.append(probe);
      const { color } = getComputedStyle(probe);
      probe.remove();
      return color;
    },
    [token, percent] as const,
  );
  return computed;
}

/** What a test reads of a rule of axe that failed: its name, and where. */
interface Violation {
  readonly id: string;
  readonly nodes: readonly { readonly target: readonly unknown[] }[];
}

/** The role of what floats at the end of the page, and is spared the rule `region`. */
const FLOATS_ALONE = ["menu", "listbox", "tooltip"] as const;

/**
 * Whether what `selector` finds holds a menu, the list of a select or a
 * tooltip, and nothing else: what places one on the page while it shows.
 * The list of a combobox is in a panel of its own, beside the line that
 * stands for an empty one.
 */
async function holdsWhatFloatsAlone(
  page: Page,
  selector: string,
): Promise<boolean> {
  const alone = await page
    .locator(selector)
    .evaluate((node: Element, roles: readonly string[]) => {
      const box = node.firstElementChild;
      const panel = box?.matches("[data-scope='combobox']") === true;
      const holder = panel ? box.firstElementChild : box;
      const role = holder?.getAttribute("role") ?? "";
      return node.childElementCount === 1 && roles.includes(role);
    }, FLOATS_ALONE);
  return alone;
}

/**
 * Where the page fails a rule of axe, each place as a selector. An open
 * menu is spared the rule `region`, as axe itself spares a dialog: it is
 * drawn at the end of the page, outside its landmarks, and has the focus
 * while it is open. So is the open list of a select, for the same
 * reason, and a tooltip that shows: a screen reader reads it
 * from the control it describes, which is in a landmark. Anything else
 * outside a landmark still fails.
 */
async function placesOf(
  page: Page,
  violation: Violation,
): Promise<readonly string[]> {
  const places = violation.nodes.map((node: Violation["nodes"][number]) =>
    node.target.join(" "),
  );
  if (violation.id !== "region") {
    return places;
  }
  const spared = await Promise.all(
    places.map(async (place: string) => {
      const alone = await holdsWhatFloatsAlone(page, place);
      return alone;
    }),
  );
  return places.filter((_place: string, at: number) => spared[at] !== true);
}

/**
 * Waits until nothing on the page is still appearing: every animation
 * that ends has ended. What moves without end, a spinner, a skeleton,
 * is not waited for.
 */
async function hasAppeared(page: Page): Promise<void> {
  await expect
    .poll(async () => {
      const appearing = await page.evaluate(() => {
        let ending = 0;
        for (const one of document.getAnimations()) {
          ending += Number(
            one.effect?.getComputedTiming().endTime !== Infinity,
          );
        }
        return ending;
      });
      return appearing;
    })
    .toBe(0);
}

/**
 * One line for each rule of axe that the page fails once what appears
 * on it has appeared, as `color-contrast: main > p`, empty when it fails
 * none. Axe reads a color through the opacity of what is fading in, so
 * it is asked when nothing is.
 */
async function violationsOf(page: Page): Promise<readonly string[]> {
  await hasAppeared(page);
  const { violations } = await new AxeBuilder({ page }).analyze();
  const lines = await Promise.all(
    violations.map(async (violation: Violation) => {
      const places = await placesOf(page, violation);
      return places.length === 0
        ? []
        : [`${violation.id}: ${places.join(", ")}`];
    }),
  );
  return lines.flat();
}

/**
 * How far what `locator` finds holds runs past its own edge, sideways, in
 * px: 0 when every word in it wraps or breaks inside it.
 */
async function overflowOf(locator: Readonly<Locator>): Promise<number> {
  const past = await locator.evaluate(
    (node: Element) => node.scrollWidth - node.clientWidth,
  );
  return past;
}

/** Waits until what floats, a dialog, a sheet or a menu, is in sight and has appeared. */
async function standsStill(surface: Readonly<Locator>): Promise<void> {
  await expect(surface).toBeVisible();
  await expect
    .poll(async () => {
      const running = await surface.evaluate(
        (node: Element) => node.getAnimations().length,
      );
      return running;
    })
    .toBe(0);
}

/** What a test reads of what covers the page: a dialog or a sheet, open. */
interface Overlay {
  /** The button that closes it, by its name in Vietnamese or in English, as the case has it. */
  readonly close: Locator;
  /** The scrim, which is drawn just before what places the surface. */
  readonly scrim: Locator;
  /** The window or the sheet, which a screen reader meets as a dialog. */
  readonly surface: Locator;
}

/**
 * Opens the page at `address`, which draws one case, presses the button
 * named `opens` by the keyboard, so that it has the focus in every
 * engine, and waits until what it opens over the page stands still.
 */
async function openOverlay(
  page: Page,
  address: string,
  opens: string,
): Promise<Overlay> {
  await open(page, address);
  await page.getByRole("button", { name: opens }).press("Enter");
  const surface = page.getByRole("dialog");
  await standsStill(surface);
  return {
    close: page.getByRole("button", { name: /^(?:Đóng|Close)$/u }),
    scrim: surface.locator("xpath=../preceding-sibling::*[1]"),
    surface,
  };
}

/**
 * What the page draws in its `<body>`: all but what Next.js puts there
 * for itself, its scripts, its announcer and a hidden box, and what the
 * site's `Toaster` keeps there on every page, the place of the toasts and
 * the announcer's two regions. With nothing floating, it is the page
 * alone, so one more is something that a closed overlay left behind.
 */
function drawnInBody(page: Page): Locator {
  return page.locator(
    "body > :not(script, next-route-announcer, [hidden], [data-gom-toaster], [data-gom-announcer])",
  );
}

/** Where the focus is: the name of what has it, its role, or its words. */
async function focusOf(page: Page): Promise<string> {
  const name = await page.evaluate(() => {
    const active = document.activeElement;
    return (
      active?.getAttribute("aria-label") ??
      active?.getAttribute("role") ??
      active?.textContent ??
      ""
    );
  });
  return name;
}

export {
  PAGES,
  addressOf,
  colorOf,
  drawnInBody,
  focusOf,
  hasAppeared,
  open,
  openOverlay,
  overflowOf,
  standsStill,
  test,
  tintOf,
  violationsOf,
};
export type { Scheme, Theme };
