import { IconFrame } from "#src/shared/icon-frame.tsx";
import type { IconProps } from "#src/shared/icon-frame.tsx";
import type { ReactNode } from "react";

/** A line that is checked and one that is not: a list of things to do. */
function ListTodoIcon(props: IconProps): ReactNode {
  return (
    <IconFrame icon={props}>
      <path d="M4.75 14h3.75a1 1 0 0 1 1 1v2.75a2 2 0 0 1-2 2h-1.75a2 2 0 0 1-2-2v-2.75a1 1 0 0 1 1-1Z" />
      <path d="M3.5 7.25 5.75 9.5l4-4.75M13.5 7h7M13.5 17h7" />
    </IconFrame>
  );
}

export { ListTodoIcon };
export type { IconProps } from "#src/shared/icon-frame.tsx";
