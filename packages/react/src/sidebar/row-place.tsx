"use client";

import type { ReactNode } from "react";
import { use } from "react";

import { InList } from "./sidebar-context.ts";

/** What a RowPlace takes: the row. */
interface RowPlaceProps {
  readonly children: ReactNode;
}

/** Where a row stands: an item of the list it is in, or the row alone, as in a footer. */
function RowPlace(props: RowPlaceProps): ReactNode {
  return use(InList) ? <li>{props.children}</li> : props.children;
}

export { RowPlace };
