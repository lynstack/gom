import type { Politeness } from "@lynstack/gom-core/announce";

/**
 * How long the announcer's regions are in the page before they take
 * words, in ms: the one copy of it that the tests of this package read.
 * The core holds its own, which no entry exports, and the announcer's
 * test here keeps the two equal: it fails for words given a millisecond
 * sooner or later than this.
 */
const READY_AFTER_MS = 200;

/**
 * The lines that the announcer's region of `politeness` holds: what a
 * screen reader was given to read. A test reads it, of the announcer
 * and of a component that announces.
 */
function said(politeness: Politeness): readonly (string | null)[] {
  return [
    ...document.querySelectorAll(`[data-gom-announcer="${politeness}"] > *`),
  ].map((line: Element) => line.textContent);
}

export { READY_AFTER_MS, said };
