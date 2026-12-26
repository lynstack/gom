import type { ReactNode, SyntheticEvent } from "react";
import type { Reached } from "#src/shared/reached.ts";
import type { SegmentOption } from "./segment-option.ts";
import { goRoundByKey } from "#src/shared/radio-ends.ts";
import { labelId } from "#src/shared/field-ids.ts";

/** The classes of the parts of a segment, as the control's recipe gives them. */
interface SegmentItemClasses {
  readonly item: string;
  readonly itemHiddenInput: string;
  readonly itemText: string;
}

/** What a SegmentItem takes: one segment of a control, and what the control says of it. */
interface SegmentItemProps {
  readonly classNames: SegmentItemClasses;
  /** An id that no other segment of the page has. */
  readonly id: string;
  /** The name of the control, which every one of its segments wears. */
  readonly name: string;
  readonly option: SegmentOption;
  /** Whether this segment holds. */
  readonly checked: boolean;
  /** Called when a person chooses it, by a press or by the arrows. */
  readonly onChange: (event: SyntheticEvent<HTMLInputElement>) => void;
  /**
   * What the radio button that Tab reaches wears for the app: the
   * control's `ref` and its `id`. Left out by every other segment.
   */
  readonly reached?: Reached | undefined;
}

/**
 * One segment of a SegmentedControl: a `<label>` around a native radio
 * button, its icon and its word. The button is named by the word alone.
 */
function SegmentItem(props: SegmentItemProps): ReactNode {
  const { classNames, id, option, reached } = props;
  return (
    <label className={classNames.item} data-part="item">
      <input
        aria-labelledby={labelId(id)}
        checked={props.checked}
        className={classNames.itemHiddenInput}
        data-part="item-hidden-input"
        disabled={option.disabled}
        id={reached?.id}
        name={props.name}
        onChange={props.onChange}
        onKeyDown={goRoundByKey}
        ref={reached?.ref}
        type="radio"
        value={option.value}
      />
      {option.icon}
      <span
        className={classNames.itemText}
        data-part="item-text"
        id={labelId(id)}
      >
        {option.label}
      </span>
    </label>
  );
}

export { SegmentItem };
