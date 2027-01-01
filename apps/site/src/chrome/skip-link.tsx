import { CONTENT } from "@/chrome/content.tsx";
import type { ReactNode } from "react";

/**
 * The first stop of Tab on a page: a link past the header and the
 * navigation, to the content. It is in sight only while it has the
 * focus.
 */
function SkipLink(): ReactNode {
  return (
    <a
      className="absolute start-4 top-3 z-50 -translate-y-20 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-float focus-visible:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      href={`#${CONTENT}`}
    >
      Skip to the content
    </a>
  );
}

export { SkipLink };
