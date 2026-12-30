import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** Three lines, the last one shorter: the menu of a page. */
function MenuIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </IconFrame>
  );
}

export { MenuIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
