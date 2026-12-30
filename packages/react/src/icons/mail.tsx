import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** An envelope: an email. */
function MailIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M5 5h14a2 2 0 0 1 2 2v7a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5v-7a2 2 0 0 1 2-2Z" />
      <path d="M4.8 8.5l5.4 4a3 3 0 0 0 3.6 0l5.4-4" />
    </IconFrame>
  );
}

export { MailIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
