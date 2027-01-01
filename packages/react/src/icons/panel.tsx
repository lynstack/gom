import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A page with a column at its start: collapse or expand the sidebar. */
function PanelIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M5 4.5h14a2 2 0 0 1 2 2v8a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5v-8a2 2 0 0 1 2-2Z" />
      <path d="M9.5 4.5v15" />
    </IconFrame>
  );
}

export { PanelIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
