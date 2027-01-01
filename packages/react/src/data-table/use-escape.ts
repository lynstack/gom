"use client";

import { useEffect, useRef } from "react";

/** Calls `cancel` at Escape while `dragged`, before what else would close at it. */
function useEscape(dragged: boolean, cancel: () => void): void {
  const newest = useRef(cancel);
  useEffect(() => {
    newest.current = cancel;
  });
  useEffect(() => {
    const press = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        newest.current();
      }
    };
    if (dragged) {
      globalThis.addEventListener("keydown", press, true);
    }
    return (): void => {
      globalThis.removeEventListener("keydown", press, true);
    };
  }, [dragged]);
}

export { useEscape };
