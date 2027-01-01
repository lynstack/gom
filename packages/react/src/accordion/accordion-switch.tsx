"use client";

import type { ReactNode, Ref } from "react";
import { accordionRecipe } from "@lynstack/gom-core/accordion";
import { switchRecipe } from "@lynstack/gom-core/switch";
import { use } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { OfAccordion } from "./accordion-style.ts";
import { SwitchLine } from "#src/shared/switch-line.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useControlId } from "#src/shared/field-ids.ts";

/** The props of an AccordionSwitch: its label and description, whether it is on, and the callback for a change. */
interface AccordionSwitchProps extends DataAttributes {
  /**
   * The label: the accessible name of the switch, and the text of the
   * row. It names the setting, and stays the same on and off.
   */
  readonly label: ReactNode;
  /**
   * Help text that says what turning the switch on does, shown under the
   * label. A screen reader reads it after the label, through
   * `aria-describedby`. Nothing renders for `undefined`, `null`, `false`
   * and `""`.
   */
  readonly description?: ReactNode | undefined;
  /** Your own icon before the label, 16 px. Hide it from screen readers. */
  readonly icon?: ReactNode | undefined;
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
  /** Classes for layout only, on the element that holds the row. */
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
 * A row of an Accordion that opens nothing: it turns one setting on or
 * off, with immediate effect. A click anywhere on the row toggles it.
 */
function AccordionSwitch(props: AccordionSwitchProps): ReactNode {
  const { icon } = props;
  const { variant } = use(OfAccordion);
  const id = useControlId(props.id);
  const row = accordionRecipe({
    classNames: { item: props.className },
    variant,
  });
  return (
    <div {...dataAttributesOf(props)} className={row.item} data-part="item">
      <SwitchLine
        busy={props.busy}
        checked={props.checked}
        classNames={{ ...switchRecipe(), root: row.switchRow }}
        description={props.description}
        disabled={props.disabled}
        id={id}
        label={props.label}
        name={props.name}
        onCheckedChange={(checked: boolean) => {
          props.onCheckedChange(checked);
        }}
        part="switch-row"
        ref={props.ref}
        start={
          Boolean(icon) && (
            <span className={row.icon} data-part="icon">
              {icon}
            </span>
          )
        }
      />
    </div>
  );
}

export { AccordionSwitch };
export type { AccordionSwitchProps };
