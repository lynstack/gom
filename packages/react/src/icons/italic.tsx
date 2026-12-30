import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A slanted letter I: italic text. */
function ItalicIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M10.5 4.5H18M6 19.5h7.5M14.25 4.5l-4.5 15" />
    </IconFrame>
  );
}

export { ItalicIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
