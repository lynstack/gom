"use client";

import { CheckboxBox } from "#src/shared/checkbox-box.tsx";
import { CheckboxInput } from "#src/shared/checkbox-input.tsx";
import type { Classes } from "./table-model.ts";
import type { ReactNode } from "react";
import { checkboxRecipe } from "@lynstack/gom-core/checkbox";

/** The classes of the box, by whether it holds a line: the same for every row. */
const BOX = checkboxRecipe();
const MIXED_BOX = checkboxRecipe({ indeterminate: true });

/** What a RowCheck takes: whether it is checked, its name, and who hears of a press. */
interface RowCheckProps {
  readonly checked: boolean | "indeterminate";
  readonly classNames: Classes;
  readonly disabled?: boolean | undefined;
  readonly label: string;
  readonly onCheckedChange: (checked: boolean, withShift: boolean) => void;
}

/** The checkbox of a row, or of the page. Its input covers the cell, so that a finger finds it. */
function RowCheck(props: RowCheckProps): ReactNode {
  const { checked, classNames } = props;
  const mixed = checked === "indeterminate";
  return (
    <span className={classNames.check} data-part="check">
      <CheckboxInput
        checked={checked}
        className={classNames.hiddenInput}
        disabled={props.disabled}
        label={props.label}
        onCheckedChange={props.onCheckedChange}
      />
      <CheckboxBox classNames={mixed ? MIXED_BOX : BOX} mixed={mixed} />
    </span>
  );
}

export { RowCheck };
