import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** An arrow over an open tray: what others send arrives here. */
function InboxIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M12 3v6.5m0 0-3-3m3 3 3-3M3 13h4c.7 0 1.2.4 1.5 1a3.9 3.9 0 0 0 7 0c.3-.6.8-1 1.5-1h4v2.5a5.5 5.5 0 0 1-5.5 5.5h-7A5.5 5.5 0 0 1 3 15.5Z" />
    </IconFrame>
  );
}

export { InboxIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
