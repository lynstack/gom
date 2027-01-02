"use client";

import type {
  NumberProblem,
  NumberRules,
  StepRules,
} from "@lynstack/gom-core/number-field";
import {
  readNumber,
  stepNumber,
  writeNumber,
} from "@lynstack/gom-core/number-field";
import { useEffect, useRef, useState } from "react";
import { announce } from "@lynstack/gom-core/announce";

/** How long the number rests before it is said, in ms: of a key that is held, only the last is. */
const SAID_AFTER = 250;

/** The decimals of a text that a step starts from: all that it has. */
const ANY_DECIMALS = 15;

/** What the field holds, and what it does with it. */
interface NumberTextOptions {
  /** Whether the app shows an error of its own, in the place of the field's. */
  readonly hasError: boolean;
  readonly invalidText: (problem: NumberProblem) => string;
  readonly onValueChange: (value: number | undefined) => void;
  readonly rules: NumberRules & StepRules;
  readonly value: number | undefined;
}

/** What is in the input, as it was typed. */
interface Draft {
  /** What is wrong with it, once the user has been told. */
  readonly problem: NumberProblem | undefined;
  readonly text: string;
  /** The number that was read of it, which the app was handed. */
  readonly value: number | undefined;
}

/** The text of a number field, and what changes it. */
interface NumberText {
  /** What is wrong with the text, once the user has been told. */
  readonly problem: NumberProblem | undefined;
  /** Ends the typing: the text is written as the language writes it, or the user is told what is wrong with it. */
  readonly settle: () => void;
  /** Moves the number by `by` steps, and answers whether it moved. */
  readonly step: (by: number) => boolean;
  readonly text: string;
  /** Takes what is typed. */
  readonly type: (text: string) => void;
}

/** Says words to a screen reader once no others have come for a moment. */
function useSaidAtRest(): (words: string) => void {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(
    () => (): void => {
      clearTimeout(timer.current);
    },
    [],
  );
  return (words: string): void => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      announce(words);
    }, SAID_AFTER);
  };
}

/**
 * What was typed, while the app holds the number that was read of it. A
 * number that the app sets itself takes its place, for good.
 */
function useDraft(
  value: number | undefined,
): readonly [Draft | undefined, (next: Draft) => void] {
  const [draft, setDraft] = useState<Draft>();
  if (draft !== undefined && !Object.is(draft.value, value)) {
    // React renders again at once, and draws nothing of this render.
    setDraft(undefined);
  }
  return [draft, setDraft];
}

/** The number in `text`, in the range or not, with all its decimals: what a step starts from. */
function numberIn(text: string, rules: NumberRules): number | undefined {
  const { affixes, locale } = rules;
  return readNumber(text, { affixes, locale, maxDecimals: ANY_DECIMALS }).value;
}

/**
 * The text of a number field whose number the app holds. What is typed
 * stays as it is until the user leaves the field, and for as long as it
 * is wrong, so that it can be corrected.
 */
function useNumberText(options: NumberTextOptions): NumberText {
  const { invalidText, onValueChange, rules, value } = options;
  const [prefix, suffix] = rules.affixes ?? [];
  const [draft, setDraft] = useDraft(value);
  const say = useSaidAtRest();
  const text = draft?.text ?? writeNumber(value, rules);

  function take(next: Draft): void {
    setDraft(next);
    if (!Object.is(next.value, value)) {
      onValueChange(next.value);
    }
  }

  return {
    problem: draft?.problem,
    settle: (): void => {
      const read = readNumber(text, rules);
      if (read.problem === undefined) {
        const written = writeNumber(read.value, rules);
        take({ problem: undefined, text: written, value: read.value });
        return;
      }
      take({ problem: read.problem, text, value: undefined });
      if (read.problem !== draft?.problem && !options.hasError) {
        announce(invalidText(read.problem));
      }
    },
    step: (by: number): boolean => {
      const next = stepNumber(numberIn(text, rules), by, rules);
      if (Object.is(next, value)) {
        return false;
      }
      const written = writeNumber(next, rules);
      take({ problem: undefined, text: written, value: next });
      say([prefix, written, suffix].filter(Boolean).join(" "));
      return true;
    },
    text,
    type: (typed: string): void => {
      const read = readNumber(typed, rules);
      const problem = read.problem === undefined ? undefined : draft?.problem;
      take({ problem, text: typed, value: read.value });
    },
  };
}

export { useNumberText };
export type { NumberText };
