"use client";

import { useEffect, useMemo, useRef } from "react";
import type { RefObject } from "react";

/** Selects the text of an input, so that what is typed next takes its place. */
interface WholeText {
  /** Selects it once Ark UI has written its text and has moved the caret to its end. */
  readonly select: () => void;
  /** Selects it now if it was to be: the user presses a key before that, which is for the whole text. */
  readonly settle: () => void;
  /** Leaves the text alone: the user is typing in it. */
  readonly leave: () => void;
}

/**
 * How long Ark UI takes to write the text of a new choice and to give
 * the input the focus, in ms: a few frames.
 */
const WRITTEN_AFTER_MS = 50;

/** Selects the whole text of `input` when asked, unless the user types first. */
function useWholeText(input: RefObject<HTMLInputElement | null>): WholeText {
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  const whole = useMemo((): WholeText => {
    function leave(): void {
      clearTimeout(wait.current);
      wait.current = undefined;
    }
    function selectNow(): void {
      leave();
      const field = input.current;
      if (field !== null && field.ownerDocument.activeElement === field) {
        field.select();
      }
    }
    return {
      leave,
      select: (): void => {
        leave();
        wait.current = setTimeout(selectNow, WRITTEN_AFTER_MS);
      },
      settle: (): void => {
        if (wait.current !== undefined) {
          selectNow();
        }
      },
    };
  }, [input]);
  useEffect(() => whole.leave, [whole]);
  return whole;
}

export { useWholeText };
export type { WholeText };
