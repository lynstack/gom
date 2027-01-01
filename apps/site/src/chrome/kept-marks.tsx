"use client";

import { putInScheme } from "@/theme/scheme-choice.ts";
import { useLayoutEffect } from "react";

/** Whether the machine is Apple's, as the script of the document found on the first page. */
let apple: boolean | undefined;

/**
 * Keeps on the document what its scripts set before the first paint: the
 * scheme, and the kind of machine. Each theme has a document of its own,
 * so a change of theme puts a new `<html>` in place of the other, with
 * neither, and its scripts do not run again. Both are set before the
 * browser paints it, so that a dark page never flashes light.
 */
function KeptMarks(): undefined {
  useLayoutEffect(() => {
    const { dataset } = document.documentElement;
    apple ??= dataset["apple"] !== undefined;
    if (apple) {
      dataset["apple"] = "";
    }
    putInScheme();
  }, []);
}

export { KeptMarks };
