/**
 * Where the focus goes in a row of tools that is one stop of Tab: what
 * `roveFocus` decides by, told the places alone, with no page.
 */

/** Where a tool is in its row. */
interface Place {
  /** Its place among the tools that can take the focus, from 0, or less when it is not one. */
  readonly at: number;
  /** How many tools can take the focus. */
  readonly count: number;
  /** Whether the text runs from right to left, where the left arrow is the one toward its end. */
  readonly rtl: boolean;
}

/**
 * Where `key` moves the focus from a tool of a row: the arrow toward the
 * end of the text to the next, the other to the one before, around the
 * ends of the row, and Home and End to its first and its last. Nothing
 * for any other key, and for a tool that is not in the row.
 *
 * @returns The place of the tool that takes the focus, from 0.
 */
function movedTo(key: string, place: Place): number | undefined {
  const { at, count, rtl } = place;
  if (at < 0 || at >= count) {
    return undefined;
  }
  return new Map([
    [rtl ? "ArrowLeft" : "ArrowRight", (at + 1) % count],
    [rtl ? "ArrowRight" : "ArrowLeft", (at + count - 1) % count],
    ["Home", 0],
    ["End", count - 1],
  ]).get(key);
}

/**
 * Which tool is nearest the one at `from`, of those that can take the
 * focus: the first after it, or else the last before it.
 *
 * @param reached For each tool, in the order of the row, whether it can
 *   take the focus.
 * @returns Its place, from 0, or nothing when none can.
 */
function nearestTo(
  from: number,
  reached: readonly boolean[],
): number | undefined {
  let before: number | undefined;
  for (const [at, can] of reached.entries()) {
    if (can && at > from) {
      return at;
    }
    if (can && at < from) {
      before = at;
    }
  }
  return before;
}

export { movedTo, nearestTo };
export type { Place };
