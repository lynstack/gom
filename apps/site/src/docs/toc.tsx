import type { Heading } from "@scripts/docs/markdown.ts";
import type { ReactNode } from "react";
import type { Section } from "@/docs/toc-links.tsx";
import { TocLinks } from "@/docs/toc-links.tsx";
import { chevronIcon } from "@/chrome/icons.tsx";

/** The depth of a section of a page, and of a part of one: what the list names. */
const SECTION = 2;
const PART = 3;

/** The fewest headings that a page has for the list to be worth drawing. */
const FEWEST = 2;

/** The sections of a page and their parts, in their order, each with the words of its heading as the eye reads them. */
function sectionsOf(headings: readonly Heading[]): readonly Section[] {
  return headings
    .filter((one: Heading) => one.depth === SECTION || one.depth === PART)
    .map((one: Heading) => ({
      anchor: one.anchor,
      part: one.depth === PART,
      text: one.text.replaceAll("`", ""),
    }));
}

/** The list as a wide screen has it: beside the page, where it stays while the page scrolls. */
function beside(sections: readonly Section[]): ReactNode {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-26 hidden max-h-[calc(100dvh-8rem)] w-52 shrink-0 self-start overflow-y-auto text-sm xl:block"
    >
      <p className="font-semibold">On this page</p>
      <TocLinks sections={sections} />
    </nav>
  );
}

/** The list as a screen with no room beside the page has it: above the page, behind its name, which a press opens. */
function above(sections: readonly Section[]): ReactNode {
  return (
    <details className="group mb-8 rounded-xl border border-border bg-card text-sm xl:hidden">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl px-4 py-2.5 font-medium text-muted-foreground select-none hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring pointer-coarse:py-3.5 [&::-webkit-details-marker]:hidden">
        {chevronIcon()}
        On this page
      </summary>
      <nav
        aria-label="On this page"
        className="border-t border-border px-4 pb-4"
      >
        <TocLinks sections={sections} />
      </nav>
    </details>
  );
}

/**
 * The sections of a page and their parts, each a link to its heading:
 * beside the page where the screen has room, or `above` it, behind a
 * press, where it has none. Nothing for a page with fewer than two.
 */
function Toc(props: {
  readonly headings: readonly Heading[];
  readonly stands: "above" | "beside";
}): ReactNode {
  const sections = sectionsOf(props.headings);
  if (sections.length < FEWEST) {
    return undefined;
  }
  return props.stands === "above" ? above(sections) : beside(sections);
}

export { Toc };
