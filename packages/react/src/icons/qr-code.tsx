import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** The corners of a QR code: show the code. */
function QrCodeIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M4.5 3.5h4.5a1 1 0 0 1 1 1v3a2.5 2.5 0 0 1-2.5 2.5h-1.5a2.5 2.5 0 0 1-2.5-2.5v-3a1 1 0 0 1 1-1Z" />
      <path d="M15 3.5h4.5a1 1 0 0 1 1 1v3a2.5 2.5 0 0 1-2.5 2.5h-1.5a2.5 2.5 0 0 1-2.5-2.5v-3a1 1 0 0 1 1-1Z" />
      <path d="M4.5 14h4.5a1 1 0 0 1 1 1v3a2.5 2.5 0 0 1-2.5 2.5h-1.5a2.5 2.5 0 0 1-2.5-2.5v-3a1 1 0 0 1 1-1Z" />
      <path d="M14 17v-3h3M20.5 14v3M20.5 20.5H17.5M14 20.5v.01" />
    </IconFrame>
  );
}

export { QrCodeIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
