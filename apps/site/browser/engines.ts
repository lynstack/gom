/**
 * What differs from one engine to another, said once: how each writes a
 * value, the key that moves the focus, and the one way a test is left
 * out of an engine that cannot run it.
 */
import type { Locator, Page } from "@playwright/test";
import { test } from "@playwright/test";

/** An engine that the tests run in, as Playwright names it. */
type Engine = "chromium" | "firefox" | "webkit";

/** The name of the engine that draws `page`. */
function engineOf(page: Page): string {
  return page.context().browser()?.browserType().name() ?? "";
}

/**
 * Leaves the test that runs out of `engine`, for what that engine, or
 * Playwright in it, cannot do at all: `why` says it in a sentence. It is
 * the one way a test is left out of an engine, so `grep -rn "unableIn("`
 * over this folder lists each one with its reason. What an engine does
 * otherwise than another is no reason: that is an assertion to write
 * for every engine, or a fault to fix.
 */
function unableIn(page: Page, engine: Engine, why: string): void {
  test.skip(engineOf(page) === engine, why);
}

/**
 * The key that moves the focus to the next control, whatever it is. It
 * is Tab, but for WebKit on a Mac: there Tab stops at a field and passes
 * a button, a checkbox and a link by, as Safari does until its user
 * asks for each item of a page, and stops at each with Option held. On
 * Linux, WebKit stops Tab at every control.
 */
function tabKeyOf(page: Page): string {
  const passesBy = engineOf(page) === "webkit" && process.platform === "darwin";
  return passesBy ? "Alt+Tab" : "Tab";
}

/**
 * Whether a button that a pointer or a finger presses takes the focus,
 * as far as a test may say. WebKit on a Mac gives it none, as Safari
 * does, by design, and on Linux it does: a test says neither of WebKit.
 */
function pressGivesFocus(page: Page): boolean {
  return engineOf(page) !== "webkit";
}

/** Moves the focus to the next control, as a person at the keyboard does. */
async function pressTab(page: Page): Promise<void> {
  await page.keyboard.press(tabKeyOf(page));
}

/** Moves the focus to the control before, as a person at the keyboard does. */
async function pressShiftTab(page: Page): Promise<void> {
  await page.keyboard.press(`Shift+${tabKeyOf(page)}`);
}

/**
 * Checks what `control` finds, or clears it, by the keyboard: the focus,
 * then Space. It is how a test goes on once the browser has held a form
 * back: Firefox then shows its message under the control it stopped at,
 * over some 40 px of the page, and a press of the pointer on what stands
 * there meets the message, not the page.
 */
async function checkByKey(control: Readonly<Locator>): Promise<void> {
  await control.press(" ");
}

/**
 * The typeface of the library, first in a `font-family` as any engine
 * writes one: Chromium keeps the quotes around a name of several words,
 * WebKit and Firefox drop them.
 */
const TYPEFACE = /^"?Be Vietnam Pro"?,/u;

/**
 * The time that reduced motion leaves a transition or an animation, a
 * hundredth of a millisecond, as any engine writes it: `1e-05s` in
 * Chromium, `0.00001s` in WebKit and Firefox.
 */
const NO_TIME = /^(?:1e-05|0\.00001)s/u;

/**
 * Puts the page in forced colors, for a test of what the engine then
 * does to a color: it draws an edge that was transparent, and drops a
 * fill. WebKit cannot, and the test is left out there. A test of a rule
 * that the library writes for forced colors, which only asks whether
 * the page is in them, calls `page.emulateMedia` and runs everywhere.
 */
async function forceColors(page: Page): Promise<void> {
  unableIn(
    page,
    "webkit",
    "WebKit forces no color: asked for forced colors, it answers the media query and draws every color as it was written. No Safari has forced colors.",
  );
  await page.emulateMedia({ forcedColors: "active" });
}

/** The color that the system gives `name`, one of its own colors, as the browser computes one. */
async function systemColorOf(page: Page, name: string): Promise<string> {
  const computed = await page.evaluate((color: string) => {
    const probe = document.createElement("span");
    probe.style.color = color;
    document.body.append(probe);
    const found = getComputedStyle(probe).color;
    probe.remove();
    return found;
  }, name);
  return computed;
}

/**
 * The parts of a pixel that Chromium and WebKit place a box by. A length
 * in them is a number that adds and subtracts with nothing left over.
 */
const PARTS_OF_A_PIXEL = 64;

/**
 * A length as a test compares it, in px to the nearest part of one that
 * a box is placed by: Firefox lays a page out in sixtieths of a pixel,
 * and answers 7.99998 for a gap of 8 px.
 */
function toPartOfPixel(length: number): number {
  return Math.round(length * PARTS_OF_A_PIXEL) / PARTS_OF_A_PIXEL;
}

/**
 * Whether what `locator` finds hides the element of its scroll bar,
 * `::-webkit-scrollbar`, which a Safari before 18.2 needs a rule for: it
 * does not know `scrollbar-width`. Firefox has no such element and hides
 * a bar by `scrollbar-width` alone, so there it hides all there is.
 */
async function hidesBarElement(locator: Readonly<Locator>): Promise<boolean> {
  const display = await locator.evaluate(
    (node: Element) => getComputedStyle(node, "::-webkit-scrollbar").display,
  );
  return display === (engineOf(locator.page()) === "firefox" ? "" : "none");
}

export {
  NO_TIME,
  TYPEFACE,
  checkByKey,
  engineOf,
  forceColors,
  hidesBarElement,
  pressGivesFocus,
  pressShiftTab,
  pressTab,
  systemColorOf,
  toPartOfPixel,
  unableIn,
};
export type { Engine };
