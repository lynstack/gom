import type { ReactNode, Ref } from "react";
import { Portal } from "@ark-ui/react/portal";

/** A point of the viewport, in px from its top left corner. */
type Point = Pick<DOMPointReadOnly, "x" | "y">;

/** What a MenuAnchor takes: its point, and the ref that the menu finds it by. */
interface MenuAnchorProps {
  readonly point: Point;
  readonly ref: Ref<HTMLSpanElement>;
}

/**
 * What the list of a ContextMenu hangs from: a place of no size at
 * `point`, which nothing can press. It stands at the end of the page,
 * where no part that is moved by a transform moves it too.
 */
function MenuAnchor(props: MenuAnchorProps): ReactNode {
  return (
    <Portal>
      <span
        aria-hidden="true"
        className="pointer-events-none fixed size-0"
        ref={props.ref}
        style={{ left: props.point.x, top: props.point.y }}
      />
    </Portal>
  );
}

export { MenuAnchor };
export type { Point };
