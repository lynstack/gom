import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Two angle brackets: code in a line of text. */
function CodeIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </IconFrame>
  );
}

export { CodeIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
