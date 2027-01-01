import type { ReactNode, Ref } from "react";
import { describedBy, descriptionId, labelId } from "./field-ids.ts";
import { ControlWords } from "./control-words.tsx";
import type { DataAttributes } from "./data-attributes.ts";
import type { SwitchPart } from "@lynstack/gom-core/switch";

/** What a SwitchLine takes: a switch that stands alone, or one that is a row of an accordion. */
interface SwitchLineProps {
  /** The id of the input, which the ids of its words are made from. */
  readonly id: string;
  /** The classes of each part of a switch, where `root` is the line. */
  readonly classNames: Readonly<Record<SwitchPart, string>>;
  /** The name of the line as a part. */
  readonly part: string;
  /** What stands before the words. */
  readonly start?: ReactNode;
  readonly label: ReactNode;
  readonly description: ReactNode;
  readonly checked: boolean;
  /** Called with what a person chose. Not called while `busy` or `disabled`. */
  readonly onCheckedChange: (checked: boolean) => void;
  readonly name: string | undefined;
  readonly busy: boolean | undefined;
  readonly disabled: boolean | undefined;
  /** The app's own ref, which is handed the input. */
  readonly ref: Ref<HTMLInputElement> | undefined;
  /** The app's own attributes, which the line wears under its own. */
  readonly data?: DataAttributes;
}

/**
 * One switch: a `<label>` around its words, a native checkbox that says it
 * is a switch, and the track that is drawn for it. The input is named by
 * the label alone, and described by the description. The `<label>` is its
 * own, so that a press anywhere on the line is a press on it.
 */
function SwitchLine(props: SwitchLineProps): ReactNode {
  const { busy = false, checked, classNames, description, id } = props;
  const described = Boolean(description);

  function turn(): void {
    if (!busy) {
      props.onCheckedChange(!checked);
    }
  }

  return (
    <label {...props.data} className={classNames.root} data-part={props.part}>
      {props.start}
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

export { SwitchLine };
