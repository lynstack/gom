import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A letter H: a heading. */
function HeadingIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M6 5v14M18 5v14M6 12h12" />
    </IconFrame>
  );
}

export { HeadingIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
