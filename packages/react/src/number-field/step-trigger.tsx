"use client";

import type { ReactElement, ReactNode } from "react";
import { useEffect, useRef } from "react";
import type { RepeatingPress } from "@lynstack/gom-core/number-field";
import { repeatPress } from "@lynstack/gom-core/number-field";

/** What a StepTrigger takes: what it does, and how it is drawn. */
interface StepTriggerProps {
  readonly className: string;
  readonly disabled: boolean;
  /** Whether the number has no step left that way. */
  readonly ended: boolean;
  readonly icon: Readonly<ReactElement>;
  readonly label: string;
  /** Takes a step, and answers whether the number moved. */
  readonly onStep: () => boolean;
  readonly part: "decrement-trigger" | "increment-trigger";
}

/** Leaves the focus, and the keyboard of a phone, where they are: in the input, for a person who types. */
function keepFocus(event: { readonly preventDefault: () => void }): void {
  event.preventDefault();
}

/**
 * What a button that goes on while it is held does with each event. A
 * hold outlives the draw that it began in, and takes each step from the
 * number that is there then.
 */
function useRepeated(act: () => boolean): RepeatingPress {
  const latest = useRef(act);
  const press = useRef<RepeatingPress>(undefined);
  useEffect(() => {
    latest.current = act;
  });
  useEffect(() => {
    const repeated = repeatPress(() => latest.current());
    press.current = repeated;
    return repeated.stop;
  }, []);
  return {
    click: (event: { readonly detail: number }): void => {
      press.current?.click(event);
    },
    start: (event: { readonly button: number }): void => {
      press.current?.start(event);
    },
    stop: (): void => {
      press.current?.stop();
    },
  };
}

/**
 * A button that moves the number by a step, and goes on while it is held.
 * Tab passes it by, since ↑ and ↓ do the same in the input. A screen
 * reader that reads the page line by line meets it.
 */
function StepTrigger(props: StepTriggerProps): ReactNode {
  const { ended, onStep } = props;
  const {
    click: handleClick,
    start: handleStart,
    stop: handleStop,
  } = useRepeated(onStep);

  return (
    <button
      aria-label={props.label}
      className={props.className}
      data-ended={ended && !props.disabled ? "" : undefined}
      data-part={props.part}
      disabled={props.disabled || ended}
      onClick={handleClick}
      onMouseDown={keepFocus}
      onPointerCancel={handleStop}
      onPointerDown={handleStart}
      onPointerLeave={handleStop}
      onPointerUp={handleStop}
      tabIndex={-1}
      type="button"
    >
      {props.icon}
    </button>
  );
}

export { StepTrigger };
