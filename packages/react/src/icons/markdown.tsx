import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** The mark of Markdown, an M beside an arrow down: text as it is typed. */
function MarkdownIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M3.5 17V7.5l4 4.5 4-4.5V17M17.5 7.5V17m0 0-3-3m3 3 3-3" />
    </IconFrame>
  );
}

export { MarkdownIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
