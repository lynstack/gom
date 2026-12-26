"use client";

import type { ReactNode } from "react";
import { dialogRecipe } from "@lynstack/gom-core/dialog";

import type { DialogPartProps } from "./dialog-part-props.ts";
import { ScrollBody } from "#src/shared/scroll-body.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The content of a Dialog. It scrolls when it is taller than the space the viewport leaves it. */
function DialogBody(props: DialogPartProps): ReactNode {
  const classNames = dialogRecipe({ classNames: { body: props.className } });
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

export { DialogBody };
