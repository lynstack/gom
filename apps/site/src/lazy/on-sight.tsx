"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/** How far from the screen something is when it starts to load, in px, so that it is there when it scrolls in. */
const AHEAD = 400;

/** Whether `box` is on the screen, or within `AHEAD` of it. */
function isNear(box: DOMRect): boolean {
  return box.top < globalThis.innerHeight + AHEAD && box.bottom > -AHEAD;
}

/**
 * Holds back what it wraps until the screen comes near it, and shows
 * `fallback` in its place until then: for what stands far down a page
 * and loads its own code when it renders (`React.lazy`), which then
 * costs the page nothing before a reader scrolls there. The box that is
 * watched needs a size of its own, so that nothing moves when what it
 * holds arrives.
 */
function OnSight(props: {
  readonly children: ReactNode;
  /** Classes of the box that is watched, which holds the children. */
  readonly className?: string;
  readonly fallback: ReactNode;
}): ReactNode {
  const holder = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const watched = holder.current;
    // The observer says when the box crosses the edge that it watches,
    // and once when it starts: the box itself says where it then is.
    const observer = new IntersectionObserver(
      () => {
        if (watched !== null && isNear(watched.getBoundingClientRect())) {
          setNear(true);
        }
      },
      { rootMargin: `${AHEAD}px` },
    );
    if (watched !== null) {
      observer.observe(watched);
    }
    return (): void => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className={props.className}
      data-near={near ? "" : undefined}
      ref={holder}
    >
      {near ? (
        <Suspense fallback={props.fallback}>{props.children}</Suspense>
      ) : (
        props.fallback
      )}
    </div>
  );
}

export { OnSight };
