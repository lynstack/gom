"use client";

import type { ReactElement, ReactNode } from "react";
import { useEffect, useState } from "react";

/** A section of a page, or a part of one: its heading's words, and the anchor a link points at. */
interface Section {
  readonly anchor: string;
  /** Whether it is a part of the section before it, which the list sets in from it. */
  readonly part: boolean;
  readonly text: string;
}

/** How far under the top of the screen a heading is when its section starts being read, in px: under the header. */
const READ_FROM = 120;

/**
 * The anchor of the last of `anchors` whose heading has passed the top
 * of the screen, or nothing before the first. A heading of a view that
 * is hidden is in no place, and is passed over.
 */
function sectionRead(anchors: readonly string[]): string | undefined {
  return anchors.findLast((anchor: string) => {
    const heading = document.querySelector(`[id="${anchor}"]`);
    return (
      heading !== null &&
      heading.getClientRects().length > 0 &&
      heading.getBoundingClientRect().top <= READ_FROM
    );
  });
}

/**
 * The sections of a page and their parts as links, with the one a
 * person is reading marked. The page tells which one that is as it
 * scrolls.
 */
function TocLinks(props: { readonly sections: readonly Section[] }): ReactNode {
  const { sections } = props;
  const [reading, setReading] = useState<string>();

  useEffect(() => {
    function follow(): void {
      setReading(sectionRead(sections.map((one: Section) => one.anchor)));
    }
    follow();
    globalThis.addEventListener("scroll", follow, { passive: true });
    return (): void => {
      globalThis.removeEventListener("scroll", follow);
    };
  }, [sections]);

  function linkTo(section: Section): ReactElement {
    return (
      <li key={section.anchor}>
        <a
          aria-current={reading === section.anchor ? "location" : undefined}
          className="-ms-px block border-s border-transparent py-1 ps-4 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current]:border-primary aria-[current]:text-foreground data-part:ps-7 pointer-coarse:py-2.5"
          data-part={section.part ? "" : undefined}
          href={`#${section.anchor}`}
        >
          {section.text}
        </a>
      </li>
    );
  }

  return (
    <ul className="mt-3 border-s border-border">
      {sections.map((section: Section) => linkTo(section))}
    </ul>
  );
}

export { TocLinks };
export type { Section };
