"use client";

import { Tab, TabList, Tabs } from "@lynstack/gom-react/tabs";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

/** The view that a page opens in: its guide. */
const FIRST = "guide";

/** The view that holds the heading a link points at, or nothing when the address points at none. */
function viewPointedAt(): string | undefined {
  const anchor = decodeURIComponent(globalThis.location.hash.slice(1));
  const heading =
    anchor === "" ? undefined : document.querySelector(`[id="${anchor}"]`);
  return heading?.closest<HTMLElement>("[data-view]")?.dataset["view"];
}

/** Whether the page draws what `node` is: nothing does while its view is hidden. */
function isDrawn(node: Element): boolean {
  return node.getClientRects().length > 0;
}

/** Whether the page draws no view but the one named `view`. */
function isDrawnAlone(view: string): boolean {
  const others = document.querySelectorAll(
    `[data-view]:not([data-view="${view}"])`,
  );
  return [...others].every((other: Element) => !isDrawn(other));
}

/**
 * The two views of a component's page, each behind a tab: its guide, for
 * who uses the component, and its spec, for who changes it. A link to a
 * heading of the view that is hidden shows that view first.
 */
function Views(props: { readonly children: ReactNode }): ReactNode {
  const [view, setView] = useState(FIRST);

  useEffect(() => {
    function show(): void {
      setView((shown: string) => viewPointedAt() ?? shown);
    }
    show();
    globalThis.addEventListener("hashchange", show);
    return (): void => {
      globalThis.removeEventListener("hashchange", show);
    };
  }, []);

  // The heading that a link points at is where it stays only once its
  // view alone is drawn: the view it replaces leaves the page a frame
  // or more later, and takes its height from above the heading. Chromium
  // and Firefox then keep the heading in its place, and WebKit does not.
  useEffect(() => {
    const anchor = decodeURIComponent(globalThis.location.hash.slice(1));
    let frame = 0;
    function scrollOnceAlone(): void {
      const heading = document.querySelector(`[id="${anchor}"]`);
      if (anchor === "" || heading === null || viewPointedAt() !== view) {
        return;
      }
      if (isDrawn(heading) && isDrawnAlone(view)) {
        heading.scrollIntoView();
      } else {
        frame = globalThis.requestAnimationFrame(scrollOnceAlone);
      }
    }
    frame = globalThis.requestAnimationFrame(scrollOnceAlone);
    return (): void => {
      globalThis.cancelAnimationFrame(frame);
    };
  }, [view]);

  return (
    <Tabs className="mt-8" onValueChange={setView} value={view}>
      <TabList label="This page">
        <Tab value="guide">Guide</Tab>
        <Tab value="spec">Spec</Tab>
      </TabList>
      {props.children}
    </Tabs>
  );
}

export { Views };
