"use client";

import type { ComponentType, ReactNode } from "react";
import type { Cases } from "@cases/shared/cases.ts";

/** What a drawer takes: the name of the case to draw, `primary`. */
interface DrawerProps {
  readonly name: string;
}

/** What draws one case of a component, by the case's name. */
type Drawer = ComponentType<DrawerProps>;

/**
 * What draws a case of `cases`, the cases of one component, as their
 * file makes them. The site is in English, so a case whose words are
 * Vietnamese says so around what it draws, in a box that takes no room
 * of its own. A name that no case has is said in the case's place: the
 * page of a component's cases reads the names from the files, as text.
 */
function drawerOf(cases: Cases): Drawer {
  return function Drawer(props: DrawerProps): ReactNode {
    const found = cases.find((one: Cases[number]) => one.name === props.name);
    if (found === undefined) {
      return <p role="alert">No case is named {props.name}.</p>;
    }
    return found.lang === "vi" ? (
      <div className="contents" lang="vi">
        {found.drawn}
      </div>
    ) : (
      found.drawn
    );
  };
}

export { drawerOf };
export type { Drawer, DrawerProps };
