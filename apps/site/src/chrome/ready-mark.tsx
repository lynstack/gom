"use client";

import { useEffect } from "react";

/**
 * Says on the document, as `data-ready`, that the browser has taken over
 * what the server drew: from then on every control of the page answers.
 * A page is taken over at once, with each case it shows, whose code the
 * browser loads for it, so the mark is set once nothing is left to take
 * over. It is what a browser test waits for before it presses anything.
 */
function ReadyMark(): undefined {
  useEffect(() => {
    document.documentElement.dataset["ready"] = "";
  }, []);
}

export { ReadyMark };
