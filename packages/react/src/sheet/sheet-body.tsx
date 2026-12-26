"use client";

import type { ReactNode } from "react";
import { sheetRecipe } from "@lynstack/gom-core/sheet";

import { ScrollBody } from "#src/shared/scroll-body.tsx";
import type { SheetPartProps } from "./sheet-part-props.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The content of a Sheet. It scrolls when it is taller than the space the sheet leaves it. */
function SheetBody(props: SheetPartProps): ReactNode {
  const classNames = sheetRecipe({ classNames: { body: props.className } });
  return (
    <ScrollBody
      app={dataAttributesOf(props)}
      bodyRef={props.ref}
      className={classNames.body}
      id={props.id}
    >
      {props.children}
    </ScrollBody>
  );
}

export { SheetBody };
