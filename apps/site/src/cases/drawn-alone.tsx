"use client";

import { DRAWERS } from "@/cases/cases.generated.ts";
import type { ReactNode } from "react";

/**
 * One case alone, drawn as its file draws it: on the server first, then
 * in the browser, which loads the cases of its component for it. It is
 * what the page of a case draws.
 */
function DrawnAlone(props: {
  readonly component: string;
  readonly name: string;
}): ReactNode {
  const Drawer = DRAWERS[props.component];
  return Drawer === undefined ? (
    <p role="alert">
      No case is named {props.component}/{props.name}.
    </p>
  ) : (
    <Drawer name={props.name} />
  );
}

export { DrawnAlone };
