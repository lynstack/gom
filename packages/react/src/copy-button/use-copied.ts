"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import { announce } from "@lynstack/gom-core/announce";
import { copyText } from "@lynstack/gom-core/clipboard";

/** What came of a press: the text was copied, or it could not be. */
type Result = "copied" | "failed";

/** What is copied: the text, or what gives it at the press. */
type Source = string | (() => Promise<string> | string);

/** How long a button shows what came of a press, in ms: a failure is longer to read. */
const SHOWN_FOR = { copied: 2000, failed: 4000 } as const;

/** How long a tooltip with those words takes to leave, in ms: it keeps them until it has. */
const LEAVES_IN = 200;

/** What a button that copies holds of its last press. */
interface Copied {
  /** Copies, then shows and says what came of it. */
  readonly press: () => void;
  /** What came of the last press, while the button shows it. */
  readonly result: Result | undefined;
  /** The same, and a moment longer: for a tooltip, whose words stay the same while it leaves. */
  readonly told: Result | undefined;
}

/** A press that ended: an object for each, so that two that end alike are each shown in full. */
interface Ended {
  readonly result: Result;
  /** Whether it has been shown for long enough. */
  readonly over: boolean;
}

/** How long `ended` is held as it is, in ms. */
function timeOf(ended: Ended): number {
  return ended.over ? LEAVES_IN : SHOWN_FOR[ended.result];
}

/** Shows `last` for its time, then lets a tooltip leave, then forgets it. */
function useForgotten(
  last: Ended | undefined,
  setLast: (next: Ended | undefined) => void,
): void {
  useEffect(() => {
    const timer =
      last === undefined
        ? undefined
        : globalThis.setTimeout(() => {
            setLast(last.over ? undefined : { ...last, over: true });
          }, timeOf(last));
    return (): void => {
      globalThis.clearTimeout(timer);
    };
  }, [last, setLast]);
}

/** Copies what `source` gives, and answers whether it did. What is loaded is asked for within the press. */
async function copyFrom(source: Source): Promise<boolean> {
  try {
    return await copyText(typeof source === "string" ? source : source());
  } catch {
    return false;
  }
}

/**
 * What a button that copies does with a press: it copies, says the words
 * of `said` for what came of it to a screen reader, and holds it for a
 * moment, for the button to show. Of two presses, the last one is shown.
 */
function useCopied(
  source: Source,
  said: Readonly<Record<Result, string>>,
): Copied {
  const [last, setLast] = useState<Ended>();
  const presses = useRef(0);
  useForgotten(last, setLast);

  async function copy(): Promise<void> {
    presses.current += 1;
    const press = presses.current;
    const result = (await copyFrom(source)) ? "copied" : "failed";
    if (press === presses.current) {
      setLast({ over: false, result });
      announce(said[result], result === "failed" ? "assertive" : "polite");
    }
  }

  return {
    press: (): void => {
      startTransition(copy);
    },
    result: last?.over === false ? last.result : undefined,
    told: last?.result,
  };
}

export { useCopied };
export type { Result, Source };
