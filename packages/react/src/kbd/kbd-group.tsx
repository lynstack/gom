import type { ReactNode, Ref } from "react";
import { kbdGroupRecipe } from "@lynstack/gom-core/kbd";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a KbdGroup: its keys, and only `className`, `id`, `ref` and `data-*` beside them. */
interface KbdGroupProps extends DataAttributes {
  /** A Kbd for each key of the shortcut, in the order they are read. */
  readonly children: ReactNode;
  /** Classes for layout only: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
  /** The `id` of the `<span>`. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the `<span>`. */
  readonly ref?: Ref<HTMLSpanElement> | undefined;
}

/** The keys of one shortcut, side by side, which a line never breaks between. */
function KbdGroup(props: KbdGroupProps): ReactNode {
  return (
    <span
      {...dataAttributesOf(props)}
      className={kbdGroupRecipe({ className: props.className })}
      id={props.id}
      ref={props.ref}
    >
      {props.children}
    </span>
  );
}

export { KbdGroup };
export type { KbdGroupProps };
