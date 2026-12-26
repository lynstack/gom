import type { ReactNode } from "react";
import { dialogRecipe } from "@lynstack/gom-core/dialog";

import type { DialogPartProps } from "./dialog-part-props.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The actions of a Dialog: your own buttons, aligned to the end of a row that stays in place while the body scrolls. */
function DialogFooter(props: DialogPartProps): ReactNode {
  const classNames = dialogRecipe({ classNames: { footer: props.className } });
  return (
    <div
      {...dataAttributesOf(props)}
      className={classNames.footer}
      data-part="footer"
      id={props.id}
      ref={props.ref}
    >
      {props.children}
    </div>
  );
}

export { DialogFooter };
