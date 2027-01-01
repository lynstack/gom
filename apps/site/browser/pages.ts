/**
 * The pages of the site as a browser test names them: the address of a
 * page of the docs, the list of them all, and what a test reads of a
 * text.
 */
import type { Locator, Page } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { engineOf } from "./engines.ts";
import { expect } from "@playwright/test";
import { hasAppeared } from "./site.ts";

/** Where the public reads the site: what its own links to itself start with. */
const SITE = "https://lynstack.github.io/gom";

/** The address of the page of the docs `slug` in `theme`, in dark when asked. */
function docOf(theme: string, slug: string, scheme = "light"): string {
  const page = `/${theme}/docs/${slug}`;
  return scheme === "dark" ? `${page}?scheme=dark` : page;
}

/**
 * Each place where `text` holds what `pattern` describes, as what its
 * group named `found` holds there.
 */
function foundIn(text: string, pattern: string): readonly string[] {
  const all: string[] = [];
  for (const one of text.matchAll(new RegExp(pattern, "gmu"))) {
    all.push(one.groups?.["found"] ?? "");
  }
  return all;
}

/**
 * The address of every page of the docs that a search engine lists, as
 * the site's own list of them names it: each in the first theme, from
 * `/teal/docs/`.
 */
async function docAddresses(page: Page): Promise<readonly string[]> {
  const answer = await page.request.get("/sitemap.xml");
  const list = await answer.text();
  return foundIn(list, String.raw`<loc>[^<]*?(?<found>/teal/docs/[^<]+)</loc>`);
}

/** The tabs that a test which walks many pages keeps open at once. */
const TABS_AT_ONCE = 4;

/**
 * What `read` answers in a tab of its own for each of `addresses`, in
 * their order, a few tabs at a time. With a tab for every page at once,
 * Firefox and WebKit take longer than the time of a test on a machine
 * of two cores, and longer with each page that the site gains.
 */
async function readOnEach<Read>(
  page: Page,
  addresses: readonly string[],
  read: (tab: Page, address: string) => Promise<Read>,
): Promise<readonly Read[]> {
  const first = addresses.slice(0, TABS_AT_ONCE);
  if (first.length === 0) {
    return [];
  }
  const answers = await Promise.all(
    first.map(async (address: string) => {
      const tab = await page.context().newPage();
      const answer = await read(tab, address);
      await tab.close();
      return answer;
    }),
  );
  const rest = await readOnEach(page, addresses.slice(TABS_AT_ONCE), read);
  return [...answers, ...rest];
}

/** What the announcer has said to a screen reader on the page, a line for each thing said. */
async function saidOn(page: Page): Promise<readonly string[]> {
  const said = await page.locator("[data-gom-announcer] > *").allTextContents();
  return said;
}

/** What a test reads of a rule of axe that failed: its name, and where. */
interface Failed {
  readonly id: string;
  readonly nodes: readonly { readonly target: readonly unknown[] }[];
}

/**
 * One line for each rule of axe that the part of the page which
 * `selector` finds fails, once what appears on the page has appeared:
 * what a test of one part of a page answers for, whatever else the
 * page holds.
 */
async function violationsWithin(
  page: Page,
  selector: string,
): Promise<readonly string[]> {
  await hasAppeared(page);
  const { violations } = await new AxeBuilder({ page })
    .include(selector)
    .analyze();
  return violations.map((failed: Failed) => {
    const places = failed.nodes.map((node: Failed["nodes"][number]) =>
      node.target.join(" "),
    );
    return `${failed.id}: ${places.join(", ")}`;
  });
}

/**
 * The leave that each engine asks of a page before it reads what it
 * copied, as Playwright names it there. Firefox, as Playwright runs it,
 * asks for none, and no engine but Chromium knows one for writing: a
 * page writes at a press without it.
 */
const TO_READ_THE_CLIPBOARD: Readonly<Record<string, readonly string[]>> = {
  chromium: ["clipboard-read", "clipboard-write"],
  webkit: ["clipboard-read"],
};

/** Lets the page read its clipboard, so that a test can say what a button copied. */
async function letReadTheClipboard(page: Page): Promise<void> {
  const leave = TO_READ_THE_CLIPBOARD[engineOf(page)] ?? [];
  await page.context().grantPermissions([...leave]);
}

/** What the clipboard of the page holds, as text: the page must be let to read it. */
async function copiedOn(page: Page): Promise<string> {
  const text = await page.evaluate(async () => {
    const held = await navigator.clipboard.readText();
    return held;
  });
  return text;
}

/**
 * Makes the clipboard of the page refuse what is written to it, as a
 * browser does that was not given leave. It is run in the page, before
 * the page's own scripts.
 */
function refuseTheClipboard(): void {
  Object.defineProperty(navigator, "clipboard", {
    value: {
      write: async (): Promise<void> => {
        await Promise.reject(
          new DOMException("Write permission denied.", "NotAllowedError"),
        );
      },
      writeText: async (): Promise<void> => {
        await Promise.reject(
          new DOMException("Write permission denied.", "NotAllowedError"),
        );
      },
    },
  });
}

/**
 * What `surface`, a window or a sheet that is open, shows from the moment
 * `button` closes it until it has left the page: its width and its title,
 * a line for each it had. It is one line when nothing in it changes under
 * the eyes of the person who closes it.
 */
async function shownAsItLeaves(
  surface: Readonly<Locator>,
  button: Readonly<Locator>,
): Promise<readonly string[]> {
  const seen = await surface.evaluateHandle((node: Element) => {
    const lines: string[] = [];
    new MutationObserver(() => {
      if (node.isConnected && node.matches("[data-state='closed']")) {
        const title = node.querySelector("h2")?.textContent ?? "";
        lines.push(`${getComputedStyle(node).width}, ${title}`);
      }
    }).observe(node, {
      attributes: true,
      characterData: true,
      childList: true,
      subtree: true,
    });
    return lines;
  });
  await button.click();
  await expect(surface).toHaveCount(0);
  const lines = await seen.jsonValue();
  return [...new Set(lines)];
}

export {
  SITE,
  copiedOn,
  docAddresses,
  docOf,
  foundIn,
  letReadTheClipboard,
  readOnEach,
  refuseTheClipboard,
  saidOn,
  shownAsItLeaves,
  violationsWithin,
};
