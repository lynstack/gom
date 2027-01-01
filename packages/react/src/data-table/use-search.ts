"use client";

import { useEffect, useRef, useState } from "react";

/** How long the typing rests before the rows are asked for, in ms. */
const REST_MS = 300;

/** The words in a search field. */
interface Typed {
  /** What was asked for last, by the field or by the app. */
  readonly asked: string;
  /** What the field shows. */
  readonly draft: string;
  /** The search of the query, as it was last drawn. */
  readonly known: string;
}

/** A search field, which asks once its typing rests. */
interface Search {
  readonly draft: string;
  /** Asks now for what is typed. */
  readonly send: () => void;
  /** Takes what the user types. */
  readonly type: (text: string) => void;
}

/** What the field holds once the search of the query is `value`: the app's words when it set others than were typed. */
function told(typed: Typed, value: string): Typed {
  return value === typed.asked
    ? { ...typed, known: value }
    : { asked: value, draft: value, known: value };
}

/**
 * Calls the newest `send` once the typing has rested, and not at all once
 * the field has left the page.
 */
function useRest(send: () => void): {
  readonly start: () => void;
  readonly stop: () => void;
} {
  const newest = useRef(send);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const stop = (): void => {
    clearTimeout(timer.current);
  };
  useEffect(() => {
    newest.current = send;
  });
  useEffect(
    () => (): void => {
      clearTimeout(timer.current);
    },
    [],
  );
  return {
    start: (): void => {
      stop();
      timer.current = setTimeout(() => {
        newest.current();
      }, REST_MS);
    },
    stop,
  };
}

/**
 * The text of a search field whose query is asked for only once the
 * typing rests. What comes back never writes over what is being typed,
 * which typing Vietnamese cannot bear: only a search that the app sets
 * itself does.
 */
function useSearch(value: string, onSearch: (text: string) => void): Search {
  const [typed, setTyped] = useState<Typed>({
    asked: value,
    draft: value,
    known: value,
  });
  if (typed.known !== value) {
    setTyped(told(typed, value));
  }

  function ask(draft: string): void {
    const asked = draft.trim();
    setTyped({ ...typed, asked, draft });
    if (asked !== typed.asked) {
      onSearch(asked);
    }
  }

  const rest = useRest(() => {
    ask(typed.draft);
  });
  return {
    draft: typed.draft,
    send: (): void => {
      rest.stop();
      ask(typed.draft);
    },
    type: (text: string): void => {
      rest.stop();
      if (text === "") {
        ask(text);
      } else {
        setTyped({ ...typed, draft: text });
        rest.start();
      }
    },
  };
}

export { useSearch };
