import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Two quotation marks: a quotation. */
function QuoteIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M10 7H6.5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2H10Z" />
      <path d="M10 13c0 2.2-1.2 3.7-3.5 4.25M19.5 7H16a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h3.5Z" />
      <path d="M19.5 13c0 2.2-1.2 3.7-3.5 4.25" />
    </IconFrame>
  );
}

export { QuoteIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
