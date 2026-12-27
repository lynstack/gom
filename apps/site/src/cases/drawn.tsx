"use client";

import { DrawnAlone } from "@/cases/drawn-alone.tsx";
import type { ReactNode } from "react";

/**
 * The components that draw a page: each takes the place of a page's
 * content, and draws its heading, an `<h1>`, which takes the focus when
 * it appears. A page of the site has one heading of its own, so it shows
 * a case of one of them standing still, as it shows a component that
 * floats (`specimens`): the case is drawn as it is, and nothing in it is
 * read as part of the page, takes the focus or answers a press. The link
 * beside it leads to the case itself. A browser test fails for a page of
 * the docs that a screen reader meets a second `<h1>` on.
 */
const DRAW_A_PAGE: ReadonlySet<string> = new Set(["status-screen"]);

/**
 * One case as a page of the site shows it, among what else the page
 * holds: drawn in the page, as the component itself, or standing still,
 * for a component that draws a page.
 */
function Drawn(props: {
  readonly component: string;
  readonly name: string;
}): ReactNode {
  const { component, name } = props;
  const drawn = <DrawnAlone component={component} name={name} />;
  return DRAW_A_PAGE.has(component) ? (
    <div className="contents" data-still={`${component}/${name}`} inert>
      {drawn}
    </div>
  ) : (
    drawn
  );
}

export { Drawn };
