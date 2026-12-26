import type { ReactNode } from "react";
import { sheetRecipe } from "@lynstack/gom-core/sheet";

import type { SheetPartProps } from "./sheet-part-props.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The actions of a Sheet: your own buttons, aligned to the end of a row that stays in place while the body scrolls. */
function SheetFooter(props: SheetPartProps): ReactNode {
  const classNames = sheetRecipe({ classNames: { footer: props.className } });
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

export { SheetFooter };
