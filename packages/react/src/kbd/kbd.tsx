import type { ReactNode, Ref } from "react";
import { kbdRecipe } from "@lynstack/gom-core/kbd";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a Kbd: the name of its key, and only `className`, `id`, `ref` and `data-*` beside it. */
interface KbdProps extends DataAttributes {
  /**
   * The name of one key, as it is printed on the keyboard: "Ctrl", "⌘",
   * "K". For keys pressed together, put a Kbd for each in a KbdGroup.
   */
  readonly children: ReactNode;
  /** Classes for layout only: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
  /** The `id` of the `<kbd>`. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the `<kbd>`. */
  readonly ref?: Ref<HTMLElement> | undefined;
}

/**
 * One key of the keyboard, for a text that tells the user what to press.
 * It only shows the key: your app listens for it. Inside a Tooltip it
 * takes the tooltip's colors.
 */
function Kbd(props: KbdProps): ReactNode {
  return (
    <kbd
      {...dataAttributesOf(props)}
      className={kbdRecipe({ className: props.className })}
      id={props.id}
      ref={props.ref}
    >
      {props.children}
    </kbd>
  );
}

export { Kbd };
export type { KbdProps };
