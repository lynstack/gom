import type { ReactNode, Ref } from "react";
import { toolbarRecipe } from "@lynstack/gom-core/toolbar";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a ToolbarSeparator: only `id`, `ref` and `data-*`. */
interface ToolbarSeparatorProps extends DataAttributes {
  /** The `id` of the separator element. Without it, the element has none. */
  readonly id?: string | undefined;
  /** A ref to the separator element, an `<hr>`. */
  readonly ref?: Ref<HTMLHRElement> | undefined;
}

/** A vertical line between two groups of tools in a Toolbar. It is exposed as a separator, and the arrow keys skip it. */
function ToolbarSeparator(props: ToolbarSeparatorProps): ReactNode {
  return (
    <hr
      {...dataAttributesOf(props)}
      aria-orientation="vertical"
      className={toolbarRecipe().separator}
      data-part="separator"
      id={props.id}
      ref={props.ref}
    />
  );
}

export { ToolbarSeparator };
export type { ToolbarSeparatorProps };
