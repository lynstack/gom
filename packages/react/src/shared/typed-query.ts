"use client";

import { useRef, useState } from "react";

/** The text that a person is typing in what searches a list, until they select an option or leave it. */
interface Query {
  /** What is typed, or nothing while nothing was: the input then shows the selected option. */
  readonly typed: string | undefined;
  /** What was typed last, before the draw that shows it. */
  readonly latest: () => string | undefined;
  /** Holds what is typed, or drops it when it is given nothing, and tells the app when the text is another. */
  readonly tell: (typed?: string) => void;
}

/** Holds what a person types, and tells `onQueryChange` of it. */
function useQuery(onQueryChange: ((text: string) => void) | undefined): Query {
  const [typed, setTyped] = useState<string>();
  const last = useRef<string>(undefined);
  return {
    latest: () => last.current,
    tell: (next?: string): void => {
      const changed = (last.current ?? "") !== (next ?? "");
      last.current = next;
      setTyped(next);
      if (changed) {
        onQueryChange?.(next ?? "");
      }
    },
    typed,
  };
}

export { useQuery };
export type { Query };
