"use client";

import type { ReactNode, Ref } from "react";
import type { SelectEntry, SelectOption } from "./select-option.ts";
import { Select as ArkSelect } from "@ark-ui/react/select";
import { FieldWords } from "#src/shared/field-words.tsx";
import { SelectHidden } from "./select-hidden.tsx";
import { SelectList } from "./select-list.tsx";
import type { SelectPart } from "@lynstack/gom-core/select";
import { SelectTrigger } from "./select-trigger.tsx";
import { describedBy } from "#src/shared/field-ids.ts";
import { useState } from "react";

/** What a SelectField takes: the words of the select, its options, and what it says of itself. */
interface SelectFieldProps {
  readonly classNames: Readonly<Record<SelectPart, string>>;
  /** The id of the trigger, which the ids of the description and of the error are made from. */
  readonly id: string;
  readonly label: ReactNode;
  readonly description: ReactNode;
  readonly error: ReactNode;
  readonly entries: readonly SelectEntry[];
  /** The selected option, or nothing while there is none. */
  readonly held: SelectOption | undefined;
  readonly placeholder: string | undefined;
  readonly busy: boolean;
  readonly triggerRef: Ref<HTMLButtonElement> | undefined;
}

/**
 * What stands in the column of a Select, as in that of a text field:
 * the label and the description, the trigger where the input is, and
 * the error. The label is Ark UI's, a `<label>` of the native
 * `<select>` that holds the value for a form, which is visually hidden:
 * a click on it moves focus to the trigger and does not open the list.
 * The list is rendered at the end of the page, while it is open.
 */
function SelectField(props: SelectFieldProps): ReactNode {
  const { classNames, description, error, held, id } = props;
  const [byPointer, setByPointer] = useState(false);
  return (
    <FieldWords
      classNames={classNames}
      description={description}
      error={error}
      id={id}
      label={
        <ArkSelect.Label className={classNames.label}>
          {props.label}
        </ArkSelect.Label>
      }
    >
      <SelectTrigger
        busy={props.busy}
        classNames={classNames}
        describedBy={describedBy(id, description, error)}
        held={held}
        onPress={setByPointer}
        placeholder={props.placeholder}
        triggerRef={props.triggerRef}
      />
      <SelectHidden selected={held?.value} />
      <SelectList
        byPointer={byPointer}
        classNames={classNames}
        entries={props.entries}
        onKey={() => {
          setByPointer(false);
        }}
        selected={held?.value}
      />
    </FieldWords>
  );
}

export { SelectField };
