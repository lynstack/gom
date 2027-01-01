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
 * How many frames Ark UI has to write the text of a new choice and to
 * give the input the focus, which moves the caret to the end. Frames,
 * and not a time: on a slow device its frame comes later than any.
 */
const FRAMES = 3;

/** Runs `act` once `frames` frames are over, with the one it waits for in `wait`. */
function afterFrames(
  frames: number,
  wait: RefObject<number | undefined>,
  act: () => void,
): void {
  wait.current = requestAnimationFrame(() => {
    if (frames > 1) {
      afterFrames(frames - 1, wait, act);
    } else {
      act();
    }
  });
}

/** Selects the whole text of `input` when asked, unless the user types first. */
function useWholeText(input: RefObject<HTMLInputElement | null>): WholeText {
  const wait = useRef<number>(undefined);
  const whole = useMemo((): WholeText => {
    function leave(): void {
      if (wait.current !== undefined) {
        cancelAnimationFrame(wait.current);
      }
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
        afterFrames(FRAMES, wait, selectNow);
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
