"use client";

import type { ReactNode, Ref } from "react";
import {
  describedBy,
  descriptionId,
  labelId,
  useControlId,
} from "#src/shared/field-ids.ts";
import { ControlWords } from "#src/shared/control-words.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { switchRecipe } from "@lynstack/gom-core/switch";

/** The props of a Switch: its label and description, whether it is on, and the callback for a change. */
interface SwitchProps extends DataAttributes {
  /**
   * The label: the accessible name of the switch, and the visible text
   * beside it. It names the setting, and stays the same on and off.
   */
  readonly label: ReactNode;
  /**
   * Help text that says what turning the switch on does, shown under the
   * label. A screen reader reads it after the label, through
   * `aria-describedby`. Nothing renders for `undefined`, `null`, `false`
   * and `""`.
   */
  readonly description?: ReactNode | undefined;
  /** Whether the switch is on. The switch is controlled: it shows this value. */
  readonly checked: boolean;
  /**
   * Called with the new state when the user toggles the switch, `true`
   * for on. Set `checked` here. Not called while `busy` or `disabled`.
   */
  readonly onCheckedChange: (checked: boolean) => void;
  /**
   * The name a form submits the switch under while it is on, with the
   * value `on`, as for a native checkbox. Without it, a form submits
   * nothing for the switch.
   */
  readonly name?: string | undefined;
  /**
   * The loading state: the change is being saved. The switch ignores
   * clicks and Space and is exposed as `aria-disabled`. Unlike
   * `disabled`, it keeps focus.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /**
   * The native `disabled` attribute, for a setting that is not available
   * yet. The switch cannot be clicked or focused, and a form submits
   * nothing for it. For a change that is being saved, use `busy`.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the root element: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The id of the input. The ids of the label and of the description
   * derive from it, with the suffixes `-label` and `-description`.
   * Without it, React generates one (`useId`).
   */
  readonly id?: string | undefined;
  /** A ref to the `<input>`, which is the element that receives focus: use it to move focus to the switch. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

/**
 * A control that turns one setting on or off, with immediate effect. It
 * is a row as wide as its container: the label and the description at
 * its start, the switch at its end, and a click anywhere on the row
 * toggles it. The accessible name is the label alone, though the row
 * holds the description too.
 */
function Switch(props: SwitchProps): ReactNode {
  const { busy = false, checked, description, onCheckedChange } = props;
  const id = useControlId(props.id);
  const described = Boolean(description);
  const classNames = switchRecipe({ classNames: { root: props.className } });

  function turn(): void {
    if (!busy) {
      onCheckedChange(!checked);
    }
  }

  return (
    <label
      {...dataAttributesOf(props)}
      className={classNames.root}
      data-part="root"
    >
      <ControlWords
        classNames={classNames}
        description={description}
        descriptionId={described ? descriptionId(id) : undefined}
        label={props.label}
        labelId={labelId(id)}
      />
      <input
        aria-describedby={describedBy(id, description, false)}
        aria-disabled={busy ? true : undefined}
        aria-labelledby={labelId(id)}
        checked={checked}
        className={classNames.hiddenInput}
        data-part="hidden-input"
        disabled={props.disabled}
        id={id}
        name={props.name}
        onChange={turn}
        ref={props.ref}
        // oxlint-disable-next-line jsx-a11y/role-has-required-aria-props -- A native checkbox says that it is on with `checked`, and ARIA in HTML forbids the `aria-checked` this rule asks for.
        role="switch"
        type="checkbox"
      />
      <span className={classNames.control} data-part="control">
        <span className={classNames.thumb} data-part="thumb" />
      </span>
    </label>
  );
}

export { Switch };
export type { SwitchProps };
